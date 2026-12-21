import { v2 as cloudinary } from "cloudinary";
import { env } from "@/lib/env";
import type {
  GetUrlOptions,
  SignedUploadUrlResult,
  StorageProvider,
  UploadOptions,
  UploadResult,
} from "./types";

export class CloudinaryProvider implements StorageProvider {
  readonly name = "cloudinary" as const;
  private cloudName: string;

  constructor() {
    this.cloudName =
      env.CLOUDINARY_CLOUD_NAME ||
      process.env.CLOUDINARY_CLOUD_NAME ||
      "duzsrrztk";

    cloudinary.config({
      cloud_name: this.cloudName,
      api_key: env.CLOUDINARY_API_KEY || process.env.CLOUDINARY_API_KEY,
      api_secret: env.CLOUDINARY_API_SECRET || process.env.CLOUDINARY_API_SECRET,
      secure: true,
    });
  }

  async upload(
    file: Buffer | Uint8Array,
    opts?: UploadOptions
  ): Promise<UploadResult> {
    return new Promise<UploadResult>((resolve, reject) => {
      const resourceType = opts?.resourceType || "auto";
      const publicId = opts?.filename
        ? resourceType === "raw"
          ? opts.filename
          : opts.filename.replace(/\.[^/.]+$/, "")
        : undefined;

      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: opts?.folder || "portfolio",
          public_id: publicId,
          resource_type: resourceType,
        },
        (error, result) => {
          if (error || !result) {
            return reject(error || new Error("Cloudinary upload failed"));
          }
          resolve({
            key: result.public_id,
            url: result.secure_url,
            width: result.width,
            height: result.height,
            mimeType: opts?.contentType || `image/${result.format}`,
            size: result.bytes,
            provider: "cloudinary",
          });
        }
      );

      uploadStream.end(Buffer.isBuffer(file) ? file : Buffer.from(file));
    });
  }

  async delete(
    key: string,
    opts?: { resourceType?: "image" | "raw" }
  ): Promise<void> {
    await cloudinary.uploader.destroy(key, {
      resource_type:
        opts?.resourceType || (key.endsWith(".json") ? "raw" : "image"),
    });
  }

  getUrl(key: string, opts?: GetUrlOptions): string {
    // If key is already a full URL, return it
    if (key.startsWith("http://") || key.startsWith("https://")) {
      return key;
    }

    const transformation: Record<string, unknown> = {
      secure: true,
      fetch_format: "auto",
      quality: opts?.quality || "auto",
      cloud_name: this.cloudName,
    };

    if (opts?.width || opts?.height) {
      transformation.width = opts.width;
      transformation.height = opts.height;
      transformation.crop = "limit";
    }

    return cloudinary.url(key, transformation);
  }

  async getSignedUploadUrl(
    opts?: UploadOptions
  ): Promise<SignedUploadUrlResult> {
    const timestamp = Math.round(new Date().getTime() / 1000);
    const folder = opts?.folder || "portfolio";
    const signature = cloudinary.utils.api_sign_request(
      { timestamp, folder },
      cloudinary.config().api_secret || ""
    );

    const apiKey = cloudinary.config().api_key;

    return {
      url: `https://api.cloudinary.com/v1_1/${this.cloudName}/auto/upload`,
      key: `${folder}/${timestamp}`,
      fields: {
        timestamp: String(timestamp),
        folder,
        api_key: apiKey || "",
        signature,
      },
    };
  }
}
