import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import {
  createDraftPreviewToken,
  verifyDraftPreviewToken,
  createUnsubscribeToken,
  verifyUnsubscribeToken,
} from "@/lib/signed-tokens";
import {
  buildLivePostWhere,
  isPostLive,
  isPostScheduled,
  formatDateTimeLocalInput,
  parseDateTimeLocalInput,
} from "@/lib/blog-scheduling";
import {
  chunkArray,
  buildUnsubscribeUrl,
  splitBodyParagraphs,
  buildNewsletterPayloadForPost,
  sendNewsletterCampaign,
} from "@/lib/newsletter-send";

describe("Phase D3: Signed Tokens, Scheduling & Newsletter", () => {
  describe("Draft preview tokens", () => {
    it("creates and verifies a valid preview token for the matching slug", () => {
      const now = 1_700_000_000;
      const token = createDraftPreviewToken("my-draft-post", 3600, now);

      expect(verifyDraftPreviewToken(token, "my-draft-post", now + 60)).toBe(
        true
      );
      expect(verifyDraftPreviewToken(token, "other-post", now + 60)).toBe(
        false
      );
    });

    it("rejects expired, tampered, or malformed preview tokens", () => {
      const now = 1_700_000_000;
      const token = createDraftPreviewToken("my-draft-post", 60, now);

      expect(verifyDraftPreviewToken(token, "my-draft-post", now + 60)).toBe(
        false
      );
      expect(verifyDraftPreviewToken(token, "my-draft-post", now + 120)).toBe(
        false
      );

      const [payload, sig] = token.split(".");
      const tampered = `${payload}.${sig.slice(0, -2)}aa`;
      expect(verifyDraftPreviewToken(tampered, "my-draft-post", now)).toBe(
        false
      );
      expect(verifyDraftPreviewToken("", "my-draft-post", now)).toBe(false);
      expect(verifyDraftPreviewToken(null, "my-draft-post", now)).toBe(false);
      expect(verifyDraftPreviewToken("invalid-token", "my-draft-post", now)).toBe(
        false
      );
    });
  });

  describe("Unsubscribe tokens", () => {
    it("normalizes email and rejects tampered or cross-domain tokens", () => {
      const token = createUnsubscribeToken("  User@Example.COM ");
      expect(verifyUnsubscribeToken(token)).toBe("user@example.com");

      const previewToken = createDraftPreviewToken("user@example.com", 3600);
      expect(verifyUnsubscribeToken(previewToken)).toBeNull();
      expect(verifyUnsubscribeToken(`${token}x`)).toBeNull();
      expect(verifyUnsubscribeToken(undefined)).toBeNull();
    });
  });

  describe("Post scheduling helpers", () => {
    const now = new Date("2026-12-21T12:00:00.000Z");

    it("distinguishes live vs scheduled posts", () => {
      expect(isPostLive({ status: "DRAFT", publishedAt: null }, now)).toBe(
        false
      );
      expect(
        isPostLive(
          { status: "PUBLISHED", publishedAt: new Date("2026-12-20T12:00:00Z") },
          now
        )
      ).toBe(true);
      expect(isPostLive({ status: "PUBLISHED", publishedAt: null }, now)).toBe(
        true
      );
      expect(
        isPostLive(
          { status: "PUBLISHED", publishedAt: new Date("2026-12-22T12:00:00Z") },
          now
        )
      ).toBe(false);

      expect(
        isPostScheduled(
          { status: "PUBLISHED", publishedAt: new Date("2026-12-22T12:00:00Z") },
          now
        )
      ).toBe(true);
      expect(
        isPostScheduled(
          { status: "DRAFT", publishedAt: new Date("2026-12-22T12:00:00Z") },
          now
        )
      ).toBe(false);
    });

    it("builds a Prisma where clause hiding future publishedAt posts", () => {
      const where = buildLivePostWhere(now);
      expect(where.status).toBe("PUBLISHED");
      expect(where.OR).toEqual([
        { publishedAt: null },
        { publishedAt: { lte: now } },
      ]);
    });

    it("formats and parses datetime-local inputs", () => {
      const d = new Date(2026, 11, 25, 9, 30);
      expect(formatDateTimeLocalInput(d)).toBe("2026-12-25T09:30");
      expect(formatDateTimeLocalInput(null)).toBe("");
      expect(parseDateTimeLocalInput("2026-12-25T09:30")).toBeInstanceOf(Date);
      expect(parseDateTimeLocalInput("  ")).toBeNull();
      expect(parseDateTimeLocalInput("not-a-date")).toBeNull();
    });
  });

  describe("Newsletter sender helpers", () => {
    it("chunks recipients and splits paragraphs cleanly", () => {
      expect(chunkArray([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
      expect(splitBodyParagraphs("First para.\n\nSecond para.\n\n")).toEqual([
        "First para.",
        "Second para.",
      ]);

      const unsubUrl = buildUnsubscribeUrl(
        "Reader@Example.com",
        "https://example.com/"
      );
      expect(unsubUrl).toMatch(
        /^https:\/\/example\.com\/unsubscribe\?token=/
      );

      const postPayload = buildNewsletterPayloadForPost(
        {
          title: "Fast websites",
          slug: "fast-websites",
          excerpt: "Why speed brings more enquiries.",
        },
        "https://example.com"
      );
      expect(postPayload.ctaUrl).toBe(
        "https://example.com/blog/fast-websites"
      );
    });

    it("fails gracefully when RESEND_API_KEY is unconfigured", async () => {
      const res = await sendNewsletterCampaign({
        resendApiKey: "",
        subject: "Test",
        headline: "Hello",
        body: "Body text here.",
        recipients: [{ email: "test@example.com" }],
      });

      expect(res.ok).toBe(false);
      if (!res.ok) {
        expect(res.error).toContain("RESEND_API_KEY");
      }
    });
  });

  describe("Font size compliance on D3 UI files", () => {
    it("contains no text-xs or custom text-[...] classes", () => {
      const files = [
        "components/site/unsubscribe-confirm.tsx",
        "app/(site)/unsubscribe/page.tsx",
        "app/(site)/blog/[slug]/page.tsx",
        "app/admin/(dashboard)/posts/page.tsx",
        "app/admin/(dashboard)/posts/post-form.tsx",
        "app/admin/(dashboard)/posts/post-quick-toggle.tsx",
        "app/admin/(dashboard)/posts/copy-preview-button.tsx",
        "app/admin/(dashboard)/posts/[id]/edit/page.tsx",
        "app/admin/(dashboard)/subscribers/page.tsx",
        "app/admin/(dashboard)/subscribers/subscribers-client.tsx",
        "app/admin/(dashboard)/subscribers/send-newsletter-card.tsx",
      ];

      for (const rel of files) {
        const content = fs.readFileSync(
          path.join(process.cwd(), rel),
          "utf-8"
        );
        expect(content, `${rel} should not use text-xs`).not.toMatch(
          /\btext-xs\b/
        );
        expect(
          content,
          `${rel} should not use custom text-[...]`
        ).not.toMatch(/\btext-\[/);
      }
    });
  });
});
