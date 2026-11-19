import { describe, it, expect } from "vitest";
import {
  getStorage,
  getCloudinary,
  getS3,
  resolveMediaUrl,
} from "@/lib/storage";
import imageLoader from "@/lib/storage/image-loader";

describe("Pluggable Storage Layer", () => {
  it("should return the correct provider instance via getStorage", () => {
    const defaultStorage = getStorage();
    expect(defaultStorage.name).toBe("cloudinary");

    const s3Storage = getStorage("s3");
    expect(s3Storage.name).toBe("s3");

    const cloudinaryStorage = getStorage("cloudinary");
    expect(cloudinaryStorage.name).toBe("cloudinary");
  });

  it("should return singleton instances from getCloudinary and getS3", () => {
    const c1 = getCloudinary();
    const c2 = getCloudinary();
    expect(c1).toBe(c2);

    const s1 = getS3();
    const s2 = getS3();
    expect(s1).toBe(s2);
  });

  describe("resolveMediaUrl", () => {
    it("should return full URLs directly", () => {
      const url = "https://images.unsplash.com/photo-12345";
      expect(resolveMediaUrl({ key: url })).toBe(url);
    });

    it("should resolve Cloudinary keys correctly", () => {
      const media = {
        key: "portfolio/sample-project",
        provider: "cloudinary",
      };
      const url = resolveMediaUrl(media, { width: 800 });
      expect(url).toContain("res.cloudinary.com");
      expect(url).toContain("portfolio/sample-project");
      expect(url).toContain("w_800");
    });

    it("should resolve S3 keys correctly", () => {
      const media = {
        key: "projects/sample.jpg",
        provider: "s3",
      };
      const url = resolveMediaUrl(media);
      expect(url).toContain("amazonaws.com");
      expect(url).toContain("projects/sample.jpg");
    });

    it("should fall back to stored URL if key is empty", () => {
      const media = {
        key: "",
        url: "https://example.com/fallback.jpg",
        provider: "cloudinary",
      };
      expect(resolveMediaUrl(media)).toBe("https://example.com/fallback.jpg");
    });
  });

  describe("next/image custom loader", () => {
    it("should inject width and quality into Cloudinary delivery URLs", () => {
      const original =
        "https://res.cloudinary.com/test-cloud/image/upload/v12345/sample.jpg";
      const optimized = imageLoader({ src: original, width: 640, quality: 75 });

      expect(optimized).toContain("w_640");
      expect(optimized).toContain("q_75");
      expect(optimized).toContain("f_auto");
    });

    it("should return external URLs unchanged", () => {
      const ext = "https://cdn.example.com/photo.png";
      expect(imageLoader({ src: ext, width: 640 })).toBe(ext);
    });
  });
});

