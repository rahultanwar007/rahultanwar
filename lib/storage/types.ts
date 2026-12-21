export type StorageProviderName = "cloudinary" | "s3";

export interface UploadOptions {
  folder?: string;
  filename?: string;
  contentType?: string;
  resourceType?: "auto" | "raw";
}

export interface GetUrlOptions {
  width?: number;
  height?: number;
  quality?: number;
}

export interface UploadResult {
  key: string;
  url: string;
  width?: number;
  height?: number;
  mimeType: string;
  size: number;
  provider: StorageProviderName;
}

export interface SignedUploadUrlResult {
  url: string;
  key: string;
  fields?: Record<string, string>;
}

export interface StorageProvider {
  readonly name: StorageProviderName;
  upload(file: Buffer | Uint8Array, opts?: UploadOptions): Promise<UploadResult>;
  delete(key: string, opts?: { resourceType?: "image" | "raw" }): Promise<void>;
  getUrl(key: string, opts?: GetUrlOptions): string;
  getSignedUploadUrl?(opts?: UploadOptions): Promise<SignedUploadUrlResult>;
}

