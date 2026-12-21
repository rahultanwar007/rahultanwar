import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { env } from "@/lib/env";
import type {
  GetUrlOptions,
  SignedUploadUrlResult,
  StorageProvider,
  UploadOptions,
  UploadResult,
} from "./types";

export class S3Provider implements StorageProvider {
  readonly name = "s3" as const;
  private client: S3Client;
  private bucket: string;
  private endpoint?: string;
  private region: string;

  constructor() {
    this.region = env.AWS_REGION || process.env.AWS_REGION || "ap-south-1";
    this.bucket = env.AWS_S3_BUCKET || process.env.AWS_S3_BUCKET || "portfolio";
    this.endpoint = env.AWS_ENDPOINT || process.env.AWS_ENDPOINT;

    const accessKeyId =
      env.AWS_ACCESS_KEY_ID || process.env.AWS_ACCESS_KEY_ID || "";
    const secretAccessKey =
      env.AWS_SECRET_ACCESS_KEY || process.env.AWS_SECRET_ACCESS_KEY || "";

    const isCustomEndpoint = Boolean(this.endpoint);

    this.client = new S3Client({
      region: this.region,
      endpoint: this.endpoint,
      forcePathStyle: isCustomEndpoint, // Required for MinIO and some S3-compatible APIs
      credentials:
        accessKeyId && secretAccessKey
          ? { accessKeyId, secretAccessKey }
          : undefined,
    });
  }

  async upload(
    file: Buffer | Uint8Array,
    opts?: UploadOptions
  ): Promise<UploadResult> {
    const folder = opts?.folder || "portfolio";
    const timestamp = Date.now();
    const cleanFilename = opts?.filename
      ? opts.filename.replace(/[^a-zA-Z0-9.-]/g, "_")
      : `${timestamp}.jpg`;

    const key = `${folder}/${timestamp}-${cleanFilename}`;
    const contentType = opts?.contentType || "application/octet-stream";
    const body = Buffer.isBuffer(file) ? file : Buffer.from(file);

    await this.client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: body,
        ContentType: contentType,
      })
    );

    const url = this.getUrl(key);

    return {
      key,
      url,
      mimeType: contentType,
      size: body.length,
      provider: "s3",
    };
  }

  async delete(
    key: string,
    opts?: { resourceType?: "image" | "raw" }
  ): Promise<void> {
    void opts;
    await this.client.send(
      new DeleteObjectCommand({
        Bucket: this.bucket,
        Key: key,
      })
    );
  }

  getUrl(key: string, opts?: GetUrlOptions): string {
    void opts;
    if (key.startsWith("http://") || key.startsWith("https://")) {
      return key;
    }

    if (this.endpoint) {
      const cleanEndpoint = this.endpoint.replace(/\/$/, "");
      return `${cleanEndpoint}/${this.bucket}/${key}`;
    }

    return `https://${this.bucket}.s3.${this.region}.amazonaws.com/${key}`;
  }

  async getSignedUploadUrl(
    opts?: UploadOptions
  ): Promise<SignedUploadUrlResult> {
    const folder = opts?.folder || "portfolio";
    const timestamp = Date.now();
    const cleanFilename = opts?.filename
      ? opts.filename.replace(/[^a-zA-Z0-9.-]/g, "_")
      : `${timestamp}.jpg`;
    const key = `${folder}/${timestamp}-${cleanFilename}`;
    const contentType = opts?.contentType || "application/octet-stream";

    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      ContentType: contentType,
    });

    const url = await getSignedUrl(this.client, command, { expiresIn: 3600 });

    return {
      url,
      key,
    };
  }
}
