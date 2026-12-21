import { Resend } from "resend";
import { prisma } from "@/lib/prisma";
import { getRedisClient } from "@/lib/redis";
import { hashIp, resolveClientIp } from "@/lib/request-ip";
import { recordAuditLog } from "@/lib/audit-log";
import { env, SITE_EMAIL } from "@/lib/env";
import { BRAND_NAME, SITE_URL } from "@/lib/brand";
import { LoginAlertEmail } from "@/emails/login-alert-email";

const KNOWN_DEVICE_TTL_SECONDS = 60 * 60 * 24 * 180; // 180 days
const memoryKnownFingerprints = new Map<string, Set<string>>();

/**
 * Formats a User-Agent string into a concise human-readable "Browser on OS" label.
 */
export function summarizeUserAgent(ua?: string | null): string {
  if (!ua || !ua.trim()) {
    return "Unknown device";
  }

  let browser = "Browser";
  if (/Edg\//i.test(ua)) browser = "Edge";
  else if (/Chrome\//i.test(ua) && !/Chromium/i.test(ua)) browser = "Chrome";
  else if (/Firefox\//i.test(ua)) browser = "Firefox";
  else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = "Safari";

  let os = "Unknown OS";
  if (/iPhone|iPad|iPod/i.test(ua)) os = "iOS";
  else if (/Android/i.test(ua)) os = "Android";
  else if (/Mac OS X|Macintosh/i.test(ua)) os = "macOS";
  else if (/Windows/i.test(ua)) os = "Windows";
  else if (/Linux/i.test(ua)) os = "Linux";

  if (browser === "Browser" && os === "Unknown OS") {
    return "Unknown device";
  }

  return `${browser} on ${os}`;
}

/**
 * Builds a deterministic, one-way device+network fingerprint from the IP hash
 * and User-Agent string.
 */
export function buildDeviceFingerprint(
  ipHash: string,
  userAgent?: string | null
): string {
  const normalizedUa = (userAgent || "").trim().slice(0, 200);
  return hashIp(`${ipHash}:${normalizedUa}`, "login-fp");
}

function getKnownKey(userId: string): string {
  return `login:known:${userId}`;
}

export async function hasSeenLoginFingerprint(
  userId: string,
  fingerprint: string
): Promise<boolean> {
  const redis = await getRedisClient();
  if (redis) {
    try {
      const result = await redis.sismember(getKnownKey(userId), fingerprint);
      return result === 1;
    } catch {
      // fall back to in-memory store
    }
  }
  return memoryKnownFingerprints.get(userId)?.has(fingerprint) ?? false;
}

export async function markLoginFingerprintSeen(
  userId: string,
  fingerprint: string
): Promise<void> {
  const redis = await getRedisClient();
  if (redis) {
    try {
      const key = getKnownKey(userId);
      await redis.sadd(key, fingerprint);
      await redis.expire(key, KNOWN_DEVICE_TTL_SECONDS);
      return;
    } catch {
      // fall back to in-memory store
    }
  }
  let set = memoryKnownFingerprints.get(userId);
  if (!set) {
    set = new Set<string>();
    memoryKnownFingerprints.set(userId, set);
  }
  set.add(fingerprint);
}

export interface SendLoginAlertEmailParams {
  resendApiKey?: string;
  toEmail?: string;
  email: string;
  deviceLabel: string;
  ipHashPrefix: string;
  signedInAtIso: string;
  siteUrl?: string;
  brandName?: string;
}

export async function sendLoginAlertEmail({
  resendApiKey = env.RESEND_API_KEY || process.env.RESEND_API_KEY,
  toEmail = SITE_EMAIL,
  email,
  deviceLabel,
  ipHashPrefix,
  signedInAtIso,
  siteUrl = SITE_URL,
  brandName = BRAND_NAME,
}: SendLoginAlertEmailParams): Promise<{
  ok: boolean;
  skipped?: boolean;
  error?: string;
}> {
  if (!resendApiKey || resendApiKey.trim().length === 0) {
    return { ok: false, skipped: true };
  }

  try {
    const resend = new Resend(resendApiKey);
    const adminAuditUrl = `${siteUrl.replace(/\/$/, "")}/admin/audit`;
    const response = await resend.emails.send({
      from: `${brandName} <onboarding@resend.dev>`,
      to: toEmail || email,
      subject: `New admin sign-in (${deviceLabel})`,
      react: LoginAlertEmail({
        email,
        deviceLabel,
        ipHashPrefix,
        signedInAtIso,
        adminAuditUrl,
        brandName,
        siteUrl,
      }),
    });

    if (response.error) {
      return { ok: false, error: response.error.message };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Failed to send login alert",
    };
  }
}

export interface HandleAdminSessionCreatedParams {
  userId: string;
  ipAddress?: string | null;
  userAgent?: string | null;
  reqHeaders?: Headers | null;
}

/**
 * Records an admin sign-in in the audit log and emails an alert when the
 * device/network fingerprint has not been seen before.
 */
export async function handleAdminSessionCreated({
  userId,
  ipAddress,
  userAgent,
  reqHeaders,
}: HandleAdminSessionCreatedParams): Promise<{ alerted: boolean }> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, role: true },
  });

  if (!user || user.role !== "ADMIN") {
    return { alerted: false };
  }

  const rawIp = reqHeaders
    ? resolveClientIp(reqHeaders)
    : ipAddress || "127.0.0.1";
  const ipHash = hashIp(rawIp);
  const deviceLabel = summarizeUserAgent(userAgent);
  const fingerprint = buildDeviceFingerprint(ipHash, userAgent);

  const seen = await hasSeenLoginFingerprint(user.id, fingerprint);
  await markLoginFingerprintSeen(user.id, fingerprint);

  await recordAuditLog({
    actorId: user.id,
    actorEmail: user.email,
    action: "auth.sign_in",
    entityType: "Auth",
    entityId: user.id,
    summary: seen
      ? `Signed in from ${deviceLabel}`
      : `New device sign-in from ${deviceLabel}`,
    ipHash,
    metadata: {
      device: deviceLabel,
      isNewDevice: !seen,
    },
  });

  if (!seen) {
    const result = await sendLoginAlertEmail({
      toEmail: user.email || SITE_EMAIL,
      email: user.email,
      deviceLabel,
      ipHashPrefix: ipHash.slice(0, 12),
      signedInAtIso: new Date().toISOString(),
    });
    return { alerted: result.ok };
  }

  return { alerted: false };
}
