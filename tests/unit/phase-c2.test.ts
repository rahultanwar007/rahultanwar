import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getContextualWhatsApp } from "@/lib/whatsapp-context";
import { getBookingUrl } from "@/lib/booking";
import { getProjectTransitionName } from "@/lib/content/projects";
import { PUBLIC_SERVICES } from "@/lib/content/services";

describe("Phase C2: Home restructure and conversion UX", () => {
  describe("C2: Interactive Home Services Tab Strip", () => {
    it("wires all 7 services into HomeServicesTabs and replaces the 7-card Home block", () => {
      const tabsPath = path.join(
        process.cwd(),
        "components",
        "site",
        "home-services-tabs.tsx"
      );
      const homePath = path.join(process.cwd(), "app", "(site)", "page.tsx");
      const tabsSource = fs.readFileSync(tabsPath, "utf8");
      const homeSource = fs.readFileSync(homePath, "utf8");

      expect(PUBLIC_SERVICES).toHaveLength(7);
      for (const symbol of [
        "Tabs",
        "TabsList",
        "TabsTrigger",
        "TabsContent",
        "IllustrationCard",
        "WhatsAppButton",
        "/services#${service.slug}",
      ]) {
        expect(tabsSource).toContain(symbol);
      }
      expect(/\btext-xs\b/.test(tabsSource)).toBe(false);

      expect(homeSource).toContain("HomeServicesTabs");
      expect(homeSource).not.toContain("otherServices.map");
    });
  });

  describe("C3: View Transitions (project card -> case study)", () => {
    it("builds valid CSS custom-ident view-transition names", () => {
      expect(
        getProjectTransitionName("the-vow-atelier-ecommerce-cms", "preview")
      ).toBe("project-preview-the-vow-atelier-ecommerce-cms");
      expect(getProjectTransitionName("My Shop / 2026!", "title")).toBe(
        "project-title-my-shop-2026"
      );
      expect(getProjectTransitionName("///", "preview")).toBe(
        "project-preview-item"
      );
    });

    it("wires ViewTransition across Home, ProjectCard, Gallery, Detail page, and globals.css", () => {
      const root = process.cwd();
      const files = [
        path.join(root, "app", "(site)", "page.tsx"),
        path.join(root, "components", "site", "project-card.tsx"),
        path.join(root, "components", "site", "project-architecture-gallery.tsx"),
        path.join(root, "app", "(site)", "projects", "[slug]", "page.tsx"),
      ];

      for (const file of files) {
        const source = fs.readFileSync(file, "utf8");
        expect(source).toContain("ViewTransition");
        expect(source).toContain('share="project-morph"');
      }

      const css = fs.readFileSync(path.join(root, "app", "globals.css"), "utf8");
      expect(css).toContain("::view-transition-old(root)");
      expect(css).toContain("::view-transition-new(root)");
      expect(css).toContain("::view-transition-group(.project-morph)");
      expect(css).toContain("::view-transition-image-pair(.project-morph)");
      expect(css).toContain("::view-transition-old(*)");
    });
  });

  describe("C4: Context-aware mobile WhatsApp bar", () => {
    it("returns tailored plain-language labels and messages per route", () => {
      const routes = [
        "/",
        "/projects",
        "/projects/the-vow-atelier-ecommerce-cms",
        "/projects/local-bakery-shop",
        "/services",
        "/start",
        "/check",
        "/check/abc123",
        "/blog",
        "/blog/some-post",
        "/about",
        "/contact",
        "/unknown-page",
      ];

      const priceOrJargon =
        /(?:₹|\$\d|\bprice\b|\bpricing\b|Next\.js|PostgreSQL|Redis|API)/i;

      for (const route of routes) {
        const ctx = getContextualWhatsApp(route);
        expect(ctx.label.length).toBeGreaterThan(3);
        expect(ctx.message.length).toBeGreaterThan(10);
        expect(priceOrJargon.test(`${ctx.label} ${ctx.message}`)).toBe(false);
      }

      expect(
        getContextualWhatsApp("/projects/the-vow-atelier-ecommerce-cms")
      ).toEqual({
        label: "Want a site like this?",
        message: "Hi, I'd like a website similar to The Vow Atelier.",
      });
      expect(getContextualWhatsApp("/projects/local-bakery-shop")).toEqual({
        label: "Want a site like this?",
        message: "Hi, I'd like a website similar to Local Bakery Shop.",
      });
      expect(getContextualWhatsApp("/check/report-1")).toEqual({
        label: "Fix my website",
        message:
          "Hi, I ran the Website Health Check and would like help improving my site.",
      });
      expect(getContextualWhatsApp("/start")).toEqual({
        label: "Need help planning?",
        message:
          "Hi, I'm using the site planner and would like to discuss my website idea.",
      });
    });

    it("wraps FloatingWhatsApp in Suspense in site layout", () => {
      const layoutSource = fs.readFileSync(
        path.join(process.cwd(), "app", "(site)", "layout.tsx"),
        "utf8"
      );
      expect(layoutSource).toMatch(
        /<Suspense[^>]*>[\s\S]*<FloatingWhatsApp\s*\/>[\s\S]*<\/Suspense>/
      );
    });
  });

  describe("C8: Contact page three choices and booking URL guard", () => {
    it("validates NEXT_PUBLIC_BOOKING_URL safely", () => {
      const prev = process.env.NEXT_PUBLIC_BOOKING_URL;
      try {
        delete process.env.NEXT_PUBLIC_BOOKING_URL;
        expect(getBookingUrl()).toBeNull();

        process.env.NEXT_PUBLIC_BOOKING_URL = "   ";
        expect(getBookingUrl()).toBeNull();

        process.env.NEXT_PUBLIC_BOOKING_URL = "javascript:alert(1)";
        expect(getBookingUrl()).toBeNull();

        process.env.NEXT_PUBLIC_BOOKING_URL = "https://cal.com/clickgrow/intro";
        expect(getBookingUrl()).toBe("https://cal.com/clickgrow/intro");
      } finally {
        if (prev === undefined) {
          delete process.env.NEXT_PUBLIC_BOOKING_URL;
        } else {
          process.env.NEXT_PUBLIC_BOOKING_URL = prev;
        }
      }
    });

    it("wires three-choice contact cards in app/(site)/contact/page.tsx", () => {
      const contactSource = fs.readFileSync(
        path.join(process.cwd(), "app", "(site)", "contact", "page.tsx"),
        "utf8"
      );
      expect(contactSource).toContain("getBookingUrl");
      expect(contactSource).toContain("WhatsApp now");
      expect(contactSource).toContain("Book a call");
      expect(contactSource).toContain("Write a message");
      expect(contactSource).toContain('href="#write-message"');
    });
  });
});
