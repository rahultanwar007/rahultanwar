let warnedMissingNumber = false;

export function getWhatsAppUrl(message?: string): string {
  const digits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
    /\D/g,
    ""
  );

  if (!digits) {
    if (process.env.NODE_ENV === "development" && !warnedMissingNumber) {
      warnedMissingNumber = true;
      console.warn(
        "[whatsapp] NEXT_PUBLIC_WHATSAPP_NUMBER is not set; falling back to /contact"
      );
    }
    return "/contact";
  }

  const trimmed = message?.trim();
  if (trimmed) {
    return `https://wa.me/${digits}?text=${encodeURIComponent(trimmed)}`;
  }

  return `https://wa.me/${digits}`;
}

export function isExternalWhatsAppUrl(url: string): boolean {
  return url.startsWith("https://wa.me/");
}
