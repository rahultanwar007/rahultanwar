/**
 * Helpers for scheduled blog posts (PUBLISHED with a future publishedAt stays hidden until that time).
 */

export function buildLivePostWhere(now: Date = new Date()) {
  return {
    status: "PUBLISHED" as const,
    OR: [{ publishedAt: null }, { publishedAt: { lte: now } }],
  };
}

export function isPostLive(
  post: { status: string; publishedAt: Date | null },
  now: Date = new Date()
): boolean {
  if (post.status !== "PUBLISHED") return false;
  if (!post.publishedAt) return true;
  return new Date(post.publishedAt).getTime() <= now.getTime();
}

export function isPostScheduled(
  post: { status: string; publishedAt: Date | null },
  now: Date = new Date()
): boolean {
  if (post.status !== "PUBLISHED") return false;
  if (!post.publishedAt) return false;
  return new Date(post.publishedAt).getTime() > now.getTime();
}

/**
 * Formats a Date or ISO string as `YYYY-MM-DDTHH:mm` in local time for `<input type="datetime-local">`.
 */
export function formatDateTimeLocalInput(
  date: Date | string | null | undefined
): string {
  if (!date) return "";
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return "";

  const pad = (n: number) => String(n).padStart(2, "0");
  const year = d.getFullYear();
  const month = pad(d.getMonth() + 1);
  const day = pad(d.getDate());
  const hours = pad(d.getHours());
  const minutes = pad(d.getMinutes());
  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

/**
 * Parses an ISO or `YYYY-MM-DDTHH:mm` string into a Date, or null if empty/invalid.
 */
export function parseDateTimeLocalInput(
  value: string | null | undefined
): Date | null {
  if (!value || typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  const d = new Date(trimmed);
  if (Number.isNaN(d.getTime())) return null;
  return d;
}
