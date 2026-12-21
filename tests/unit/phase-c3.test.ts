import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  DEFAULT_LOCALE,
  HI_ROUTES,
  SUPPORTED_LOCALES,
  getAlternateLocalePath,
  getLocaleFromPathname,
  localizeHref,
  stripLocalePrefix,
} from "@/lib/i18n/config";
import { HI_DICTIONARY } from "@/lib/i18n/dictionaries";
import { getContextualWhatsApp } from "@/lib/whatsapp-context";
import manifest from "@/app/manifest";
import sitemap from "@/app/sitemap";
import { BRAND_NAME } from "@/lib/brand";

function readPngDimensions(filePath: string): {
  signature: number[];
  width: number;
  height: number;
} {
  const buf = fs.readFileSync(filePath);
  const signature = Array.from(buf.subarray(0, 8));
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  return { signature, width, height };
}

describe("Phase C3: Hindi toggle and PWA", () => {
  describe("C6: i18n routing & Hindi dictionary", () => {
    it("resolves locales, strips /hi prefixes, and localizes internal links cleanly", () => {
      expect(DEFAULT_LOCALE).toBe("en");
      expect(SUPPORTED_LOCALES).toEqual(["en", "hi"]);
      expect(HI_ROUTES).toHaveLength(8);

      expect(getLocaleFromPathname("/")).toBe("en");
      expect(getLocaleFromPathname("/services")).toBe("en");
      expect(getLocaleFromPathname("/hi")).toBe("hi");
      expect(getLocaleFromPathname("/hi/services")).toBe("hi");

      expect(stripLocalePrefix("/hi")).toBe("/");
      expect(stripLocalePrefix("/hi/contact")).toBe("/contact");
      expect(stripLocalePrefix("/projects/demo")).toBe("/projects/demo");

      expect(localizeHref("/", "hi")).toBe("/hi");
      expect(localizeHref("/services#business-websites", "hi")).toBe(
        "/hi/services#business-websites"
      );
      expect(localizeHref("/projects/demo-site", "hi")).toBe(
        "/projects/demo-site"
      );
      expect(localizeHref("https://wa.me/919876543210", "hi")).toBe(
        "https://wa.me/919876543210"
      );
      expect(localizeHref("/hi/start?type=cafe", "en")).toBe("/start?type=cafe");

      expect(getAlternateLocalePath("/")).toEqual({
        targetLocale: "hi",
        href: "/hi",
      });
      expect(getAlternateLocalePath("/hi")).toEqual({
        targetLocale: "en",
        href: "/",
      });
      expect(getAlternateLocalePath("/hi/check")).toEqual({
        targetLocale: "en",
        href: "/check",
      });
      expect(getAlternateLocalePath("/projects/vow-atelier")).toEqual({
        targetLocale: "hi",
        href: "/hi/projects",
      });
      expect(getAlternateLocalePath("/blog/my-post")).toEqual({
        targetLocale: "hi",
        href: "/hi/blog",
      });
      expect(getAlternateLocalePath("/check/report-123")).toEqual({
        targetLocale: "hi",
        href: "/hi/check",
      });
    });

    it("marks Hindi dictionary with TODO(owner) and contains zero price tokens", () => {
      const dictSource = fs.readFileSync(
        path.join(process.cwd(), "lib", "i18n", "dictionaries.ts"),
        "utf8"
      );
      expect(dictSource).toContain("TODO(owner): review Hindi");

      const serialized = JSON.stringify(HI_DICTIONARY);
      expect(/(?:₹|\$\d|\bpricing\b|\baffordable\b)/i.test(serialized)).toBe(
        false
      );
      expect(HI_DICTIONARY.services.items).toHaveLength(7);
    });

    it("returns localized Hindi WhatsApp context for /hi routes", () => {
      const routes = [
        "/hi",
        "/hi/projects",
        "/hi/services",
        "/hi/start",
        "/hi/check",
        "/hi/blog",
        "/hi/about",
        "/hi/contact",
      ];

      for (const route of routes) {
        const ctx = getContextualWhatsApp(route);
        expect(ctx.label.length).toBeGreaterThan(3);
        expect(ctx.message).toContain("नमस्ते");
        expect(/(?:₹|\$\d|\bprice\b|\bpricing\b)/i.test(ctx.message)).toBe(
          false
        );
      }
    });

    it("wires LanguageToggle into Navbar and wraps Footer and PwaRegister in Suspense", () => {
      const root = process.cwd();
      const navbar = fs.readFileSync(
        path.join(root, "components", "site", "navbar.tsx"),
        "utf8"
      );
      const siteLayout = fs.readFileSync(
        path.join(root, "app", "(site)", "layout.tsx"),
        "utf8"
      );

      expect(navbar).toContain("LanguageToggle");
      expect(siteLayout).toMatch(
        /<Suspense[^>]*>[\s\S]*<PwaRegister\s*\/>[\s\S]*<\/Suspense>/
      );
      expect(siteLayout).toMatch(
        /<Suspense[^>]*>[\s\S]*<Footer[\s\S]*\/>[\s\S]*<\/Suspense>/
      );
    });

    it("includes all /hi static routes in sitemap", async () => {
      const entries = await sitemap();
      const urls = entries.map((e) => e.url);

      for (const route of HI_ROUTES) {
        const expected = route === "/" ? "/hi" : `/hi${route}`;
        expect(urls.some((u) => u.endsWith(expected))).toBe(true);
      }
    });
  });

  describe("C10: PWA manifest, icons, service worker, and offline page", () => {
    it("serves a valid Web App Manifest with 192x192 and 512x512 PNG icons", () => {
      const data = manifest();
      expect(data.name).toBe(BRAND_NAME);
      expect(data.short_name).toBe(BRAND_NAME);
      expect(data.start_url).toBe("/");
      expect(data.display).toBe("standalone");
      expect(Array.isArray(data.icons)).toBe(true);
      expect(data.icons?.length).toBeGreaterThanOrEqual(2);

      const icon192 = readPngDimensions(
        path.join(process.cwd(), "public", "icon-192.png")
      );
      expect(icon192.signature).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
      expect(icon192.width).toBe(192);
      expect(icon192.height).toBe(192);

      const icon512 = readPngDimensions(
        path.join(process.cwd(), "public", "icon-512.png")
      );
      expect(icon512.signature).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
      expect(icon512.width).toBe(512);
      expect(icon512.height).toBe(512);
    });

    it("configures navigate-only service worker skipping /admin and /api", () => {
      const swSource = fs.readFileSync(
        path.join(process.cwd(), "public", "sw.js"),
        "utf8"
      );
      expect(swSource).toContain('"/offline"');
      expect(swSource).toContain('"/admin"');
      expect(swSource).toContain('"/api"');
      expect(swSource).toContain('request.mode !== "navigate"');

      const offlinePage = fs.readFileSync(
        path.join(process.cwd(), "app", "(site)", "offline", "page.tsx"),
        "utf8"
      );
      expect(offlinePage).toContain("OfflineRetryButton");
      expect(offlinePage).toContain('href="/"');
    });
  });
});
