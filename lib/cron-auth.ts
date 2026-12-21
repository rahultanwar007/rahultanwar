import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Validates `Authorization: Bearer <CRON_SECRET>` in constant time.
 * Fails CLOSED: returns "unconfigured" when CRON_SECRET is missing so the
 * route can respond 503 instead of running for anyone.
 */
export function checkCronAuth(
  authHeader: string | null
): "ok" | "unauthorized" | "unconfigured" {
  const secret = process.env.CRON_SECRET;
  if (!secret) return "unconfigured";

  // Hash both sides so lengths match for timingSafeEqual.
  const expected = createHash("sha256").update(`Bearer ${secret}`).digest();
  const received = createHash("sha256").update(authHeader ?? "").digest();
  return timingSafeEqual(expected, received) ? "ok" : "unauthorized";
}
