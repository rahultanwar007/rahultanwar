import { resolveMediaUrl } from "./index";

export interface ImageLoaderProps {
  src: string;
  width: number;
  quality?: number;
}

/**
 * Custom Next.js Image loader that optimizes images based on their storage provider.
 */
export default function imageLoader({
  src,
  width,
  quality,
}: ImageLoaderProps): string {
  // If src is a full URL not from Cloudinary, return with basic query params
  if (src.startsWith("http://") || src.startsWith("https://")) {
    // If it's already a Cloudinary delivery URL, inject width and quality params
    if (src.includes("res.cloudinary.com")) {
      const parts = src.split("/upload/");
      if (parts.length === 2) {
        const q = quality || 80;
        const transformation = `f_auto,q_${q},w_${width},c_limit`;
        return `${parts[0]}/upload/${transformation}/${parts[1]}`;
      }
    }
    return src;
  }

  // If src is a storage key, resolve it
  return resolveMediaUrl(
    {
      key: src,
      provider: "cloudinary", // default fallback
    },
    { width, quality }
  );
}

