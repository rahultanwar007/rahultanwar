import { describe, it, expect } from "vitest";
import {
  assertPublicHost,
  isPrivateIp,
  normalizeCheckUrl,
  safeFetchHtml,
} from "@/lib/health-check/ssrf";
import {
  analyzeHtml,
  buildHealthCheckReport,
} from "@/lib/health-check/analyzer";
import HealthCheckOpenGraphImage from "@/app/(site)/check/[id]/opengraph-image";

describe("Phase B1: Website Health Check", () => {
  describe("SSRF guard & URL normalization", () => {
    it("normalizes bare domains and rejects unsafe URLs", () => {
      expect(normalizeCheckUrl("example.com")?.toString()).toBe(
        "https://example.com/"
      );
      expect(normalizeCheckUrl("http://example.com/about#top")?.toString()).toBe(
        "http://example.com/about"
      );

      expect(normalizeCheckUrl("file:///etc/passwd")).toBeNull();
      expect(normalizeCheckUrl("javascript:alert(1)")).toBeNull();
      expect(normalizeCheckUrl("http://localhost:3000")).toBeNull();
      expect(normalizeCheckUrl("http://metadata.google.internal")).toBeNull();
      expect(normalizeCheckUrl("https://my-app.local")).toBeNull();
      expect(normalizeCheckUrl("https://user:pass@example.com")).toBeNull();
      expect(normalizeCheckUrl("https://example.com:8080")).toBeNull();
    });

    it("detects private, loopback, link-local, and metadata IPs", () => {
      for (const bad of [
        "127.0.0.1",
        "10.0.0.1",
        "172.16.5.10",
        "172.31.255.1",
        "192.168.1.1",
        "169.254.169.254",
        "100.64.0.1",
        "0.0.0.0",
        "224.0.0.1",
        "::1",
        "::",
        "fc00::1",
        "fd12::1",
        "fe80::1",
        "::ffff:127.0.0.1",
        "::ffff:169.254.169.254",
      ]) {
        expect(isPrivateIp(bad), `${bad} should be private`).toBe(true);
      }

      expect(isPrivateIp("8.8.8.8")).toBe(false);
      expect(isPrivateIp("1.1.1.1")).toBe(false);
      expect(isPrivateIp("2606:4700:4700::1111")).toBe(false);
    });

    it("rejects hostnames that resolve to private IPs", async () => {
      await expect(
        assertPublicHost("evil.example", async () => [
          { address: "169.254.169.254", family: 4 },
        ])
      ).rejects.toThrow();

      await expect(
        assertPublicHost("good.example", async () => [
          { address: "93.184.216.34", family: 4 },
        ])
      ).resolves.toBeUndefined();
    });

    it("blocks redirects to private IPs and enforces maxRedirects & byte cap", async () => {
      const publicLookup = async (host: string) => {
        if (host === "internal.example") {
          return [{ address: "10.0.0.5", family: 4 }];
        }
        return [{ address: "93.184.216.34", family: 4 }];
      };

      const redirectToPrivateFetch: typeof fetch = async () =>
        new Response(null, {
          status: 302,
          headers: { location: "https://internal.example/secret" },
        });

      await expect(
        safeFetchHtml("https://public.example", {
          fetchFn: redirectToPrivateFetch,
          lookupFn: publicLookup,
        })
      ).rejects.toThrow();

      const loopFetch: typeof fetch = async () =>
        new Response(null, {
          status: 302,
          headers: { location: "https://public.example/next" },
        });

      await expect(
        safeFetchHtml("https://public.example", {
          fetchFn: loopFetch,
          lookupFn: publicLookup,
          maxRedirects: 2,
        })
      ).rejects.toThrow(/Too many redirects/);

      const bigBody = "x".repeat(2000);
      const cappedFetch: typeof fetch = async () =>
        new Response(bigBody, { status: 200 });

      const res = await safeFetchHtml("https://public.example", {
        fetchFn: cappedFetch,
        lookupFn: publicLookup,
        maxBytes: 256,
      });
      expect(res.html.length).toBe(256);
    });
  });

  describe("Plain-language analyzer & report builder", () => {
    it("scores a well-built site as Great with plain-language summary", () => {
      const html = `
        <html>
          <head>
            <title>Himalayan Roast Café — Fresh Coffee in Manali</title>
            <meta name="description" content="Visit Himalayan Roast Café for fresh coffee, wood-fired pizza, and cosy mountain seating." />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          </head>
          <body>
            <a href="https://wa.me/919876543210">Chat on WhatsApp</a>
          </body>
        </html>
      `;
      const report = buildHealthCheckReport({
        id: "abc123",
        finalUrl: "https://himalayanroast.example/",
        html,
        hasSitemap: true,
        mobileScore: 96,
        lcpSeconds: 1.4,
      });

      expect(report.score).toBe(100);
      expect(report.grade).toBe("Great");
      expect(report.checks.every((c) => c.status === "pass")).toBe(true);
      expect(report.whatsappSummary).toContain("himalayanroast.example");
      expect(report.whatsappSummary).toContain("100/100");
    });

    it("flags missing HTTPS, viewport, Google metadata, and WhatsApp contact", () => {
      const html = "<html><head></head><body><p>Welcome</p></body></html>";
      const checks = analyzeHtml("http://old-shop.example/", html, false);
      expect(checks.every((c) => c.status === "fail")).toBe(true);

      const report = buildHealthCheckReport({
        id: "xyz789",
        finalUrl: "http://old-shop.example/",
        html,
        hasSitemap: false,
        mobileScore: 32,
        lcpSeconds: 6.4,
      });

      expect(report.score).toBe(0);
      expect(report.grade).toBe("Losing customers");
      expect(report.whatsappSummary).toContain("old-shop.example");
    });
  });

  describe("Health Check OG image", () => {
    it("generates a valid PNG response", async () => {
      const res = await HealthCheckOpenGraphImage({
        params: Promise.resolve({ id: "missing-report" }),
      });
      expect(res.status).toBe(200);
      expect(res.headers.get("content-type")).toContain("image/png");
      const bytes = new Uint8Array(await res.arrayBuffer());
      expect(Array.from(bytes.slice(0, 4))).toEqual([0x89, 0x50, 0x4e, 0x47]);
    });
  });
});
