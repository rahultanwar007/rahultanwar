const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/** True when server-side Turnstile verification is configured. */
export function isTurnstileEnabled(): boolean {
  return Boolean(process.env.TURNSTILE_SECRET_KEY);
}

/**
 * Verifies a Cloudflare Turnstile token on the server.
 * Graceful no-op (returns true) when `TURNSTILE_SECRET_KEY` is not set.
 */
export async function verifyTurnstile(
  token: string | undefined | null,
  ip?: string
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set("remoteip", ip);

    const res = await fetch(VERIFY_URL, {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

/** Minimum time (ms) a human needs to fill a form; faster submissions are bots. */
export const MIN_FORM_FILL_MS = 2000;

/**
 * Honeypot + timing check. Returns true when the submission looks automated.
 * `startedAt` is optional so older clients keep working.
 */
export function looksLikeBot(input: {
  honeypot?: string | null;
  startedAt?: number | null;
}): boolean {
  if (input.honeypot && input.honeypot.trim().length > 0) return true;
  if (
    typeof input.startedAt === "number" &&
    Number.isFinite(input.startedAt) &&
    Date.now() - input.startedAt < MIN_FORM_FILL_MS
  ) {
    return true;
  }
  return false;
}
