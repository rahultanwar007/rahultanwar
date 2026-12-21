import { createHmac } from "node:crypto";
import { headers } from "next/headers";

const FALLBACK_IP = "127.0.0.1";

type HeaderLike = { get(name: string): string | null };

/**
 * Resolves the client IP from trusted proxy headers.
 *
 * Order:
 * 1. `x-real-ip`: set by Caddy (`header_up X-Real-IP {remote_host}`) and Vercel
 *    from the real socket, so clients cannot spoof it.
 * 2. The LAST `x-forwarded-for` hop: proxies append to this header, so the
 *    first entry is client-controlled while the last one comes from our proxy.
 */
export function resolveClientIp(reqHeaders: HeaderLike): string {
  const realIp = reqHeaders.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwardedFor = reqHeaders.get("x-forwarded-for");
  if (forwardedFor) {
    const hops = forwardedFor
      .split(",")
      .map((hop) => hop.trim())
      .filter(Boolean);
    const last = hops[hops.length - 1];
    if (last) return last;
  }

  return FALLBACK_IP;
}

/** Reads the client IP for the current request (Server Actions, Route Handlers, RSC). */
export async function getClientIp(): Promise<string> {
  try {
    return resolveClientIp(await headers());
  } catch {
    return FALLBACK_IP;
  }
}

function getHashSalt(): string {
  return (
    process.env.IP_HASH_SALT ||
    process.env.BETTER_AUTH_SECRET ||
    process.env.AUTH_SECRET ||
    "ip-hash-dev-salt"
  );
}

/**
 * One-way HMAC-SHA256 hash of an IP (optionally scoped, e.g. per day), so raw
 * visitor IPs are never stored. Returns 64 lowercase hex characters.
 */
export function hashIp(ip: string, scope = ""): string {
  return createHmac("sha256", getHashSalt())
    .update(scope ? `${scope}:${ip}` : ip)
    .digest("hex");
}
