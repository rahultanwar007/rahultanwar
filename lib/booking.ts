export function getBookingUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
  if (!raw) return null;

  try {
    const parsed = new URL(raw);
    const isLocalHttp =
      parsed.protocol === "http:" &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1");

    if (parsed.protocol === "https:" || isLocalHttp) {
      return parsed.toString();
    }

    return null;
  } catch {
    return null;
  }
}
