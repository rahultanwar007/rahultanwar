export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export const ALLOWED_UPLOAD_MIMES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "application/pdf",
] as const;

export type AllowedMime = (typeof ALLOWED_UPLOAD_MIMES)[number];

/**
 * Inspects file magic bytes to determine the true MIME type.
 * Returns null if the bytes do not match an allowed format.
 */
export function detectMimeFromMagicBytes(buf: Buffer): AllowedMime | null {
  if (buf.length < 4) return null;

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "image/jpeg";
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf.length >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return "image/png";
  }

  // WebP: RIFF....WEBP
  if (
    buf.length >= 12 &&
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }

  // AVIF: ....ftypavif | ....ftypavis | ....ftypmif1
  if (
    buf.length >= 12 &&
    buf.subarray(4, 8).toString("ascii") === "ftyp" &&
    ["avif", "avis", "mif1"].includes(buf.subarray(8, 12).toString("ascii"))
  ) {
    return "image/avif";
  }

  // PDF: %PDF-
  if (buf.length >= 5 && buf.subarray(0, 5).toString("ascii") === "%PDF-") {
    return "application/pdf";
  }

  return null;
}

export type UploadValidationResult =
  | { ok: true; mimeType: AllowedMime }
  | { ok: false; error: string };

/**
 * Validates an uploaded buffer by size, declared type (explicitly blocking SVG),
 * and actual magic-byte signature.
 */
export function validateUploadBuffer(
  buf: Buffer,
  declaredMime?: string,
  options?: { pdfOnly?: boolean }
): UploadValidationResult {
  if (buf.length === 0) {
    return { ok: false, error: "Uploaded file is empty." };
  }

  if (buf.length > MAX_UPLOAD_BYTES) {
    return {
      ok: false,
      error: "File exceeds the 10 MB upload limit.",
    };
  }

  if (declaredMime && declaredMime.toLowerCase().includes("svg")) {
    return {
      ok: false,
      error: "SVG uploads are blocked for security reasons.",
    };
  }

  const detected = detectMimeFromMagicBytes(buf);
  if (!detected) {
    return {
      ok: false,
      error: "Unsupported file format. Allowed: JPEG, PNG, WebP, AVIF, PDF.",
    };
  }

  if (options?.pdfOnly && detected !== "application/pdf") {
    return {
      ok: false,
      error: "Only valid PDF files are allowed for resumes.",
    };
  }

  return { ok: true, mimeType: detected };
}
