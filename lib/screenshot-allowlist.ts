import { prisma } from "@/lib/prisma";

const ALLOWLIST_TTL_MS = 5 * 60 * 1000;
let allowlistCache: { urls: Set<string>; expiresAt: number } | null = null;

export function normalizeScreenshotTarget(raw: string): string | null {
  try {
    const u = new URL(raw);
    if (!["http:", "https:"].includes(u.protocol)) return null;
    u.hash = "";
    return u.toString();
  } catch {
    return null;
  }
}

/**
 * Only live URLs of PUBLISHED projects may be screenshotted. Without this the
 * route is an open proxy that burns the upstream screenshot quota.
 */
export async function isAllowedScreenshotTarget(
  normalizedUrl: string
): Promise<boolean> {
  const now = Date.now();
  if (!allowlistCache || allowlistCache.expiresAt < now) {
    try {
      const projects = await prisma.project.findMany({
        where: { status: "PUBLISHED", liveUrl: { not: null } },
        select: { liveUrl: true },
      });
      const urls = new Set<string>();
      for (const p of projects) {
        const n = p.liveUrl ? normalizeScreenshotTarget(p.liveUrl) : null;
        if (n) urls.add(n);
      }
      allowlistCache = { urls, expiresAt: now + ALLOWLIST_TTL_MS };
    } catch {
      return false;
    }
  }
  return allowlistCache.urls.has(normalizedUrl);
}

/** Test helper: clears the in-memory allowlist cache. */
export function resetScreenshotAllowlistCache(): void {
  allowlistCache = null;
}
