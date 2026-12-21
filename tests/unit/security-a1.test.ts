import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect, vi, afterEach } from "vitest";
import { NextRequest } from "next/server";
import { resolveClientIp, hashIp } from "@/lib/request-ip";
import { checkCronAuth } from "@/lib/cron-auth";
import { resolveAuthSecret } from "@/lib/auth";
import {
  looksLikeBot,
  verifyTurnstile,
  MIN_FORM_FILL_MS,
} from "@/lib/turnstile";
import {
  normalizeScreenshotTarget,
  resetScreenshotAllowlistCache,
} from "@/lib/screenshot-allowlist";
import { GET as getScreenshot } from "@/app/api/screenshot/route";
import { prisma } from "@/lib/prisma";
import {
  OrganizationJsonLd,
  ArticleJsonLd,
} from "@/components/site/json-ld";

describe("Phase A1: Security Core Fixes", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    resetScreenshotAllowlistCache();
  });

  describe("Client IP resolution & hashing", () => {
    it("prefers x-real-ip over x-forwarded-for", () => {
      const headers = new Headers({
        "x-real-ip": "203.0.113.10",
        "x-forwarded-for": "198.51.100.1, 198.51.100.2",
      });
      expect(resolveClientIp(headers)).toBe("203.0.113.10");
    });

    it("uses the last x-forwarded-for hop when x-real-ip is absent", () => {
      const headers = new Headers({
        "x-forwarded-for": "1.2.3.4, 198.51.100.77",
      });
      expect(resolveClientIp(headers)).toBe("198.51.100.77");
    });

    it("falls back to 127.0.0.1 when no IP headers exist", () => {
      expect(resolveClientIp(new Headers())).toBe("127.0.0.1");
    });

    it("hashes IPs as 64-char hex HMACs and changes with scope", () => {
      const raw = "203.0.113.42";
      const h1 = hashIp(raw);
      const h2 = hashIp(raw, "view:2026-12-20");

      expect(h1).toMatch(/^[0-9a-f]{64}$/);
      expect(h2).toMatch(/^[0-9a-f]{64}$/);
      expect(h1).not.toContain(raw);
      expect(h1).not.toBe(h2);
    });
  });

  describe("Cron fail-closed auth", () => {
    it("returns unconfigured when CRON_SECRET is unset", () => {
      vi.stubEnv("CRON_SECRET", "");
      expect(checkCronAuth("Bearer anything")).toBe("unconfigured");
    });

    it("returns unauthorized for missing or wrong Bearer token", () => {
      vi.stubEnv("CRON_SECRET", "super-secret-cron-token-123");
      expect(checkCronAuth(null)).toBe("unauthorized");
      expect(checkCronAuth("Bearer wrong-token")).toBe("unauthorized");
    });

    it("returns ok for exact Bearer match", () => {
      vi.stubEnv("CRON_SECRET", "super-secret-cron-token-123");
      expect(checkCronAuth("Bearer super-secret-cron-token-123")).toBe("ok");
    });
  });

  describe("Auth secret production guard", () => {
    it("throws in production runtime when secret is missing, default, or < 32 chars", () => {
      vi.stubEnv("NODE_ENV", "production");
      vi.stubEnv("NEXT_PHASE", "");
      vi.stubEnv("AUTH_SECRET", "");

      vi.stubEnv("BETTER_AUTH_SECRET", "");
      expect(() => resolveAuthSecret()).toThrow();

      vi.stubEnv(
        "BETTER_AUTH_SECRET",
        "dev-secret-change-in-production-min-32-chars"
      );
      expect(() => resolveAuthSecret()).toThrow();

      vi.stubEnv("BETTER_AUTH_SECRET", "too-short");
      expect(() => resolveAuthSecret()).toThrow();
    });

    it("accepts a 32+ char secret in production runtime", () => {
      vi.stubEnv("NODE_ENV", "production");
      vi.stubEnv("NEXT_PHASE", "");
      const valid = "a-very-strong-random-production-secret-32-plus";
      vi.stubEnv("BETTER_AUTH_SECRET", valid);
      expect(resolveAuthSecret()).toBe(valid);
    });
  });

  describe("Bot & Turnstile checks", () => {
    it("flags non-empty honeypot and sub-2s submissions", () => {
      expect(looksLikeBot({ honeypot: "https://spam.example" })).toBe(true);
      expect(looksLikeBot({ startedAt: Date.now() - 500 })).toBe(true);
      expect(
        looksLikeBot({
          honeypot: "",
          startedAt: Date.now() - (MIN_FORM_FILL_MS + 500),
        })
      ).toBe(false);
    });

    it("skips Turnstile when TURNSTILE_SECRET_KEY is unset", async () => {
      vi.stubEnv("TURNSTILE_SECRET_KEY", "");
      expect(await verifyTurnstile(undefined)).toBe(true);
    });

    it("rejects missing or failed Turnstile tokens when secret is set", async () => {
      vi.stubEnv("TURNSTILE_SECRET_KEY", "secret-key");
      expect(await verifyTurnstile("")).toBe(false);

      const fetchSpy = vi
        .spyOn(globalThis, "fetch")
        .mockResolvedValueOnce(
          new Response(JSON.stringify({ success: false }), { status: 200 })
        )
        .mockResolvedValueOnce(
          new Response(JSON.stringify({ success: true }), { status: 200 })
        );

      expect(await verifyTurnstile("bad-token", "1.2.3.4")).toBe(false);
      expect(await verifyTurnstile("good-token", "1.2.3.4")).toBe(true);
      expect(fetchSpy).toHaveBeenCalledTimes(2);
    });
  });

  describe("Screenshot proxy allowlist", () => {
    it("rejects non-http(s) URLs and strips hashes", () => {
      expect(normalizeScreenshotTarget("file:///etc/passwd")).toBeNull();
      expect(normalizeScreenshotTarget("javascript:alert(1)")).toBeNull();
      expect(
        normalizeScreenshotTarget("https://example.com/page#section")
      ).toBe("https://example.com/page");
    });

    it("returns 403 for non-allowlisted URLs", async () => {
      vi.spyOn(prisma.project, "findMany").mockResolvedValue([
        { liveUrl: "https://allowed-client.example" } as never,
      ]);

      const req = new NextRequest(
        "http://localhost:3000/api/screenshot?url=https://evil-ssrf.example"
      );
      const res = await getScreenshot(req);
      expect(res.status).toBe(403);
    });
  });

  describe("JSON-LD XSS escaping", () => {
    it("escapes < as \\u003c in script output", () => {
      const html = renderToStaticMarkup(
        React.createElement(ArticleJsonLd, {
          title: "Test </script><script>alert(1)</script>",
          description: "Safe <desc>",
          publishedAt: "2026-12-20T00:00:00Z",
          url: "https://tnwr.in/blog/test",
        })
      );
      expect(html).not.toContain("</script><script>");
      expect(html).toContain("\\u003c/script>");

      const orgHtml = renderToStaticMarkup(
        React.createElement(OrganizationJsonLd)
      );
      expect(orgHtml).toContain("application/ld+json");
    });
  });
});
