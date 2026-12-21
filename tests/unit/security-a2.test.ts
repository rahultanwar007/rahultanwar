import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "@/proxy";
import { sanitizeRichHtml } from "@/lib/sanitize-html";
import {
  MAX_UPLOAD_BYTES,
  validateUploadBuffer,
} from "@/lib/upload-validation";

describe("Phase A2: Security Deep Hardening", () => {
  describe("Proxy CSP & COOP headers", () => {
    it("sets static Content-Security-Policy-Report-Only and COOP headers", () => {
      const req = new NextRequest("http://localhost:3000/");
      const res = proxy(req);

      const csp = res.headers.get("Content-Security-Policy-Report-Only");
      expect(csp).toBeTruthy();
      expect(csp).toContain("default-src 'self'");
      expect(csp).toContain("frame-ancestors 'none'");
      expect(csp).toContain("object-src 'none'");
      expect(csp).toContain("https://challenges.cloudflare.com");
      expect(csp).toContain("https://res.cloudinary.com");
      expect(res.headers.get("Cross-Origin-Opener-Policy")).toBe(
        "same-origin"
      );
    });
  });

  describe("HTML sanitization", () => {
    it("strips scripts, event handlers, and javascript: URIs", () => {
      const dirty =
        '<p>Hello</p><script>alert(1)</script><img src="https://res.cloudinary.com/a.png" onerror="alert(2)" /><a href="javascript:alert(3)" target="_blank">Click</a>';
      const clean = sanitizeRichHtml(dirty);

      expect(clean).toContain("<p>Hello</p>");
      expect(clean).not.toContain("<script>");
      expect(clean).not.toContain("onerror");
      expect(clean).not.toContain("javascript:");
      expect(clean).toContain('rel="noopener noreferrer"');
    });

    it("preserves safe Tiptap formatting and links", () => {
      const safe =
        '<h2>Heading</h2><ul><li>Item</li></ul><pre><code class="language-ts">const x = 1;</code></pre><a href="https://tnwr.in" target="_blank">Site</a>';
      const clean = sanitizeRichHtml(safe);

      expect(clean).toContain("<h2>Heading</h2>");
      expect(clean).toContain("<ul><li>Item</li></ul>");
      expect(clean).toContain('<code class="language-ts">const x = 1;</code>');
      expect(clean).toContain('href="https://tnwr.in"');
      expect(clean).toContain('rel="noopener noreferrer"');
    });
  });

  describe("Upload validation", () => {
    it("accepts valid JPEG, PNG, WebP, AVIF, and PDF magic bytes", () => {
      const jpeg = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10]);
      const png = Buffer.from([
        0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00,
      ]);
      const webp = Buffer.concat([
        Buffer.from("RIFF"),
        Buffer.from([0x00, 0x00, 0x00, 0x00]),
        Buffer.from("WEBP"),
      ]);
      const avif = Buffer.concat([
        Buffer.from([0x00, 0x00, 0x00, 0x18]),
        Buffer.from("ftypavif"),
      ]);
      const pdf = Buffer.from("%PDF-1.7\n...");

      expect(validateUploadBuffer(jpeg, "image/jpeg")).toEqual({
        ok: true,
        mimeType: "image/jpeg",
      });
      expect(validateUploadBuffer(png, "image/png")).toEqual({
        ok: true,
        mimeType: "image/png",
      });
      expect(validateUploadBuffer(webp, "image/webp")).toEqual({
        ok: true,
        mimeType: "image/webp",
      });
      expect(validateUploadBuffer(avif, "image/avif")).toEqual({
        ok: true,
        mimeType: "image/avif",
      });
      expect(
        validateUploadBuffer(pdf, "application/pdf", { pdfOnly: true })
      ).toEqual({
        ok: true,
        mimeType: "application/pdf",
      });
    });

    it("rejects SVG, spoofed MIME, empty buffers, >10MB buffers, and non-PDF resumes", () => {
      const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>');
      const fakePng = Buffer.from("<html><script>alert(1)</script></html>");
      const png = Buffer.from([
        0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00,
      ]);
      const oversized = Buffer.alloc(MAX_UPLOAD_BYTES + 1);

      expect(validateUploadBuffer(svg, "image/svg+xml").ok).toBe(false);
      expect(validateUploadBuffer(fakePng, "image/png").ok).toBe(false);
      expect(validateUploadBuffer(Buffer.alloc(0), "image/png").ok).toBe(false);
      expect(validateUploadBuffer(oversized, "image/png").ok).toBe(false);
      expect(
        validateUploadBuffer(png, "image/png", { pdfOnly: true }).ok
      ).toBe(false);
    });
  });

  describe("Security metadata & 2FA migration", () => {
    it("provides RFC 9116 security.txt", () => {
      const filePath = path.join(
        process.cwd(),
        "public",
        ".well-known",
        "security.txt"
      );
      expect(fs.existsSync(filePath)).toBe(true);
      const content = fs.readFileSync(filePath, "utf8");
      expect(content).toContain("Contact:");
      expect(content).toContain("Expires:");
    });

    it("includes the two-factor authentication Prisma migration", () => {
      const migrationPath = path.join(
        process.cwd(),
        "prisma",
        "migrations",
        "20261221000000_add_two_factor",
        "migration.sql"
      );
      expect(fs.existsSync(migrationPath)).toBe(true);
      const sql = fs.readFileSync(migrationPath, "utf8");
      expect(sql).toContain("twoFactorEnabled");
      expect(sql).toContain("two_factors");
    });
  });
});
