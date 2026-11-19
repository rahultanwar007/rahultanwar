import { env } from "@/lib/env";
import { CloudinaryProvider } from "./cloudinary";
import { S3Provider } from "./s3";
import type {
  GetUrlOptions,
  StorageProvider,
  StorageProviderName,
} from "./types";

export * from "./types";
export { CloudinaryProvider } from "./cloudinary";
export { S3Provider } from "./s3";

let cloudinaryInstance: CloudinaryProvider | null = null;
let s3Instance: S3Provider | null = null;

export function getCloudinary(): CloudinaryProvider {
  if (!cloudinaryInstance) {
    cloudinaryInstance = new CloudinaryProvider();
  }
  return cloudinaryInstance;
}

export function getS3(): S3Provider {
  if (!s3Instance) {
    s3Instance = new S3Provider();
  }
  return s3Instance;
}

export function getStorage(provider?: StorageProviderName): StorageProvider {
  const active =
    provider ||
    (env.STORAGE_PROVIDER as StorageProviderName) ||
    (process.env.STORAGE_PROVIDER as StorageProviderName) ||
    "cloudinary";

  if (active === "s3") {
    return getS3();
  }

  return getCloudinary();
}

/**
 * Resolves a media record's public URL based on its specific provider stored in the DB.
 * Ensures existing Cloudinary assets remain functional even if STORAGE_PROVIDER is switched to S3.
 */
export function resolveMediaUrl(
  media: {
    provider?: string | null;
    key: string;
    url?: string | null;
  },
  opts?: GetUrlOptions
): string {
  if (!media.key) {
    return media.url || "";
  }

  if (media.key.startsWith("http://") || media.key.startsWith("https://")) {
    return media.key;
  }

  const provider = media.provider?.toLowerCase();

  if (provider === "cloudinary") {
    return getCloudinary().getUrl(media.key, opts);
  }

  if (provider === "s3") {
    return getS3().getUrl(media.key, opts);
  }

  // Fallback to stored URL or active provider's resolution
  return media.url || getStorage().getUrl(media.key, opts);
}

