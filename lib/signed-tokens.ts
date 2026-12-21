import { createHmac, timingSafeEqual } from "crypto";
import { env } from "@/lib/env";

const PREVIEW_DOMAIN = "draft-preview:";
const UNSUBSCRIBE_DOMAIN = "newsletter-unsubscribe:";

function getSigningSecret(): string {
  return (
    process.env.BETTER_AUTH_SECRET ||
    process.env.AUTH_SECRET ||
    env.BETTER_AUTH_SECRET
  );
}

function signPayload(domain: string, encodedPayload: string): string {
  return createHmac("sha256", getSigningSecret())
    .update(`${domain}${encodedPayload}`)
    .digest("base64url");
}

function verifySignature(
  domain: string,
  encodedPayload: string,
  signature: string
): boolean {
  const expected = signPayload(domain, encodedPayload);
  const sigBuf = Buffer.from(signature, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (sigBuf.length !== expectedBuf.length) {
    return false;
  }
  return timingSafeEqual(sigBuf, expectedBuf);
}

interface DraftPreviewPayload {
  t: "preview";
  s: string;
  exp: number;
}

interface UnsubscribePayload {
  t: "unsub";
  e: string;
}

/**
 * Creates a signed, expiring token for previewing a draft or scheduled blog post.
 */
export function createDraftPreviewToken(
  slug: string,
  ttlSeconds = 7 * 24 * 60 * 60,
  nowSeconds = Math.floor(Date.now() / 1000)
): string {
  const payload: DraftPreviewPayload = {
    t: "preview",
    s: slug,
    exp: nowSeconds + ttlSeconds,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = signPayload(PREVIEW_DOMAIN, encoded);
  return `${encoded}.${sig}`;
}

/**
 * Verifies a draft preview token for a given slug and expiration timestamp.
 */
export function verifyDraftPreviewToken(
  token: string | null | undefined,
  expectedSlug: string,
  nowSeconds = Math.floor(Date.now() / 1000)
): boolean {
  if (!token || typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [encoded, signature] = parts;
  if (!encoded || !signature) return false;

  if (!verifySignature(PREVIEW_DOMAIN, encoded, signature)) {
    return false;
  }

  try {
    const raw = Buffer.from(encoded, "base64url").toString("utf8");
    const parsed = JSON.parse(raw) as Partial<DraftPreviewPayload>;
    if (
      parsed.t !== "preview" ||
      typeof parsed.s !== "string" ||
      parsed.s !== expectedSlug ||
      typeof parsed.exp !== "number" ||
      !Number.isFinite(parsed.exp)
    ) {
      return false;
    }
    return parsed.exp > nowSeconds;
  } catch {
    return false;
  }
}

/**
 * Creates a signed token for newsletter unsubscribe links.
 */
export function createUnsubscribeToken(email: string): string {
  const normalized = email.trim().toLowerCase();
  const payload: UnsubscribePayload = {
    t: "unsub",
    e: normalized,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = signPayload(UNSUBSCRIBE_DOMAIN, encoded);
  return `${encoded}.${sig}`;
}

/**
 * Verifies a newsletter unsubscribe token and returns the normalized email or null.
 */
export function verifyUnsubscribeToken(
  token: string | null | undefined
): string | null {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, signature] = parts;
  if (!encoded || !signature) return null;

  if (!verifySignature(UNSUBSCRIBE_DOMAIN, encoded, signature)) {
    return null;
  }

  try {
    const raw = Buffer.from(encoded, "base64url").toString("utf8");
    const parsed = JSON.parse(raw) as Partial<UnsubscribePayload>;
    if (
      parsed.t !== "unsub" ||
      typeof parsed.e !== "string" ||
      parsed.e.trim().length === 0
    ) {
      return null;
    }
    return parsed.e.trim().toLowerCase();
  } catch {
    return null;
  }
}
