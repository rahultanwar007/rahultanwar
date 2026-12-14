import fs from "node:fs";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, it, expect } from "vitest";
import {
  getSiteSettings,
  getHomepageData,
  getProjects,
  getProjectBySlug,
  getPosts,
  getPostBySlug,
  getAllTags,
} from "@/lib/queries/site";
import { submitInquiry } from "@/lib/actions/inquiry";
import { subscribeNewsletter } from "@/lib/actions/newsletter";
import { toggleLikeAction } from "@/lib/actions/likes";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { GET as getRssFeed } from "@/app/feed.xml/route";
import OpenGraphImage, {
  alt as ogAlt,
  size as ogSize,
  contentType as ogContentType,
} from "@/app/opengraph-image";
import {
  OrganizationJsonLd,
  PersonJsonLd,
  ArticleJsonLd,
  ProjectJsonLd,
} from "@/components/site/json-ld";
import { BRAND_NAME, SITE_URL } from "@/lib/brand";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import {
  PUBLIC_SERVICES,
  getPublicServiceBySlug,
} from "@/lib/content/services";
import { formatPublicProject } from "@/lib/content/projects";
import { formatPublicPost } from "@/lib/content/blog";
import { prisma } from "@/lib/prisma";

describe("Phase 5: Public Site & SEO", () => {
  describe("Site Queries", () => {
    it("retrieves site settings singleton", async () => {
      const settings = await getSiteSettings();
      expect(settings).not.toBeNull();
      expect(settings?.email).toBe("rahul@tnwr.in");
    });

    it("retrieves homepage data bundle", async () => {
      const data = await getHomepageData();
      expect(data.settings).not.toBeNull();
      expect(data.services.length).toBeGreaterThan(0);
      expect(data.skills.length).toBeGreaterThan(0);
      expect(data.projects.length).toBeGreaterThan(0);
      expect(data.experiences.length).toBeGreaterThan(0);
      expect(data.testimonials.length).toBeGreaterThan(0);
    });

    it("retrieves published projects and by slug", async () => {
      const projects = await getProjects();
      expect(projects.length).toBeGreaterThan(0);

      const firstSlug = projects[0].slug;
      const project = await getProjectBySlug(firstSlug);
      expect(project).not.toBeNull();
      expect(project?.slug).toBe(firstSlug);
      expect(Array.isArray(project?.techStack)).toBe(true);
    });

    it("retrieves published posts and by slug", async () => {
      const posts = await getPosts();
      expect(posts.length).toBeGreaterThan(0);

      const firstSlug = posts[0].slug;
      const post = await getPostBySlug(firstSlug);
      expect(post).not.toBeNull();
      expect(post?.slug).toBe(firstSlug);
      expect(post?.tags.length).toBeGreaterThan(0);
    });

    it("retrieves all tags with post counts", async () => {
      const tags = await getAllTags();
      expect(tags.length).toBeGreaterThan(0);
      expect(tags[0]._count).toBeDefined();
    });
  });

  describe("Public Server Actions", () => {
    it("validates and submits an inquiry", async () => {
      const testIp = `test-ip-${Date.now()}`;

      // 1. Invalid input
      const invalidRes = await submitInquiry(
        {
          name: "J",
          email: "not-an-email",
          projectType: "Full-Stack Web App",
          budget: "$1,000 - $3,000",
          message: "Too short",
        },
        testIp
      );
      expect(invalidRes.success).toBe(false);
      expect(invalidRes.error).toBeDefined();

      // 2. Valid input (without budget)
      const validRes = await submitInquiry(
        {
          name: "Alice Founder",
          email: "alice@startup.com",
          projectType: "Website",
          message:
            "Hello! We are looking for a fast business website that brings us customers.",
        },
        testIp
      );
      expect(validRes.success).toBe(true);
      expect(validRes.inquiryId).toBeDefined();
    });

    it("validates and records newsletter subscription", async () => {
      const testIp = `test-newsletter-${Date.now()}`;
      const res = await subscribeNewsletter("subscriber@example.com", testIp);
      expect(res.success).toBe(true);
    });

    it("records a like toggle via Server Action", async () => {
      const res = await toggleLikeAction(
        "building-production-ready-web-applications-with-nextjs",
        "test-visitor-site-" + Date.now()
      );
      expect(res.success).toBe(true);
      expect(typeof res.likes).toBe("number");
      expect(typeof res.liked).toBe("boolean");
    });
  });

  describe("SEO & Feeds", () => {
    it("generates a comprehensive dynamic sitemap", async () => {
      const entries = await sitemap();
      expect(Array.isArray(entries)).toBe(true);
      expect(entries.length).toBeGreaterThan(5);

      const urls = entries.map((e) => e.url);
      expect(urls.some((u) => u.includes("/projects"))).toBe(true);
      expect(urls.some((u) => u.includes("/blog"))).toBe(true);
      expect(
        urls.some((u) =>
          u.includes("building-production-ready-web-applications-with-nextjs")
        )
      ).toBe(true);
    });

    it("generates an RSS 2.0 XML feed with correct headers", async () => {
      const response = await getRssFeed();
      expect(response.status).toBe(200);
      expect(response.headers.get("Content-Type")).toContain("application/xml");

      const xml = await response.text();
      expect(xml).toContain("<rss version=\"2.0\"");
      expect(xml).toContain("<channel>");
      expect(xml).toContain(BRAND_NAME);
    });

    it("builds WhatsApp URLs and falls back to /contact when unset", () => {
      const prev = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
      try {
        delete process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
        expect(getWhatsAppUrl("Hi there")).toBe("/contact");

        process.env.NEXT_PUBLIC_WHATSAPP_NUMBER = "+91 98765-43210";
        expect(getWhatsAppUrl("Hi, I'm interested in Business Websites")).toBe(
          "https://wa.me/919876543210?text=Hi%2C%20I'm%20interested%20in%20Business%20Websites"
        );
        expect(getWhatsAppUrl()).toBe("https://wa.me/919876543210");
      } finally {
        if (prev === undefined) {
          delete process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
        } else {
          process.env.NEXT_PUBLIC_WHATSAPP_NUMBER = prev;
        }
      }
    });
  });

  describe("Public Services Content & Visual Assets", () => {
    it("exports the exact 7 services in exact order with plain language and zero prices", () => {
      const expectedTitles = [
        "Business Websites",
        "Easy-Edit Admin Panel",
        "Blog Management",
        "Google Visibility (SEO)",
        "Smart AI Assistants",
        "Booking, Order and Customer Systems",
        "Care and Support",
      ];

      expect(PUBLIC_SERVICES.map((s) => s.title)).toEqual(expectedTitles);
      expect(new Set(PUBLIC_SERVICES.map((s) => s.slug)).size).toBe(7);
      expect(getPublicServiceBySlug("business-websites")?.title).toBe(
        "Business Websites"
      );

      const pricePattern = /(?:₹|\$|price|pricing|affordable|\/mo\b|per month)/i;
      const jargonPattern =
        /\b(?:Next\.js|SSR|Core Web Vitals|JSON-LD|sitemap|robots\.txt|CMS|CRM|LLM|chatbot|API|PostgreSQL|Redis)\b/i;

      for (const service of PUBLIC_SERVICES) {
        const wordCount = service.description.trim().split(/\s+/).length;
        expect(wordCount).toBeLessThanOrEqual(15);
        expect(service.whatsappMessage).toBe(
          `Hi, I'm interested in ${service.title}`
        );

        const combinedText = [
          service.title,
          service.description,
          ...service.benefits,
          service.illustrationAlt,
        ].join(" ");
        expect(pricePattern.test(combinedText)).toBe(false);
        expect(jargonPattern.test(combinedText)).toBe(false);

        const svgPath = path.join(
          process.cwd(),
          "public",
          service.illustration.replace(/^\//, "")
        );
        expect(fs.existsSync(svgPath)).toBe(true);
        const svgContent = fs.readFileSync(svgPath, "utf8");
        expect(svgContent).toContain('viewBox="0 0 800 600"');
        expect(pricePattern.test(svgContent)).toBe(false);
      }
    });
  });

  describe("Home Page (Phase 3)", () => {
    it("uses shared visual components with zero prices, zero font-size violations, and no legacy stack/timeline blocks", () => {
      const homePath = path.join(process.cwd(), "app", "(site)", "page.tsx");
      const source = fs.readFileSync(homePath, "utf8");

      expect(/\btext-xs\b/.test(source)).toBe(false);
      expect(/\btext-\[\d+(?:\.\d+)?(?:px|rem|em)\]/.test(source)).toBe(false);
      expect(
        /(?:₹|hourlyRate|projectStartingRate|retainerMonthlyRate|advisoryWeeklyRate)/.test(
          source
        )
      ).toBe(false);

      for (const symbol of [
        "PUBLIC_SERVICES",
        "BrowserFrame",
        "PhoneFrame",
        "SectionHeader",
        "SplitSection",
        "IllustrationCard",
        "IconBadge",
        "CtaStrip",
        "WhatsAppButton",
      ]) {
        expect(source).toContain(symbol);
      }

      expect(source).not.toContain("skillsByCategory");
      expect(source).not.toContain("experiences.map");
      expect(source).not.toContain("ProjectDiagram");
    });
  });

  describe("Services Page (Phase 4)", () => {
    it("renders all 7 static services with shared components, anchors, plain-language FAQs, zero prices, and zero font-size violations", () => {
      const servicesPath = path.join(
        process.cwd(),
        "app",
        "(site)",
        "services",
        "page.tsx"
      );
      const source = fs.readFileSync(servicesPath, "utf8");

      expect(/\btext-xs\b/.test(source)).toBe(false);
      expect(/\btext-\[\d+(?:\.\d+)?(?:px|rem|em)\]/.test(source)).toBe(false);
      expect(
        /(?:₹|\$\d|getServicesData|BYOK|affordable|pricing|\bprice\b)/i.test(
          source
        )
      ).toBe(false);

      const jargonPattern =
        /\b(?:Next\.js|SSR|Core Web Vitals|JSON-LD|sitemap|robots\.txt|CMS|CRM|LLM|chatbot|API|PostgreSQL|Redis|GA4)\b/i;
      expect(jargonPattern.test(source)).toBe(false);

      for (const symbol of [
        "PUBLIC_SERVICES",
        "SectionHeader",
        "SplitSection",
        "IllustrationCard",
        "IconBadge",
        "WhatsAppButton",
        "FaqAccordion",
        "CtaStrip",
        "id={service.slug}",
      ]) {
        expect(source).toContain(symbol);
      }

      const faqMatches = [...source.matchAll(/\ba:\s*"([^"]+)"/g)];
      expect(faqMatches.length).toBeGreaterThan(0);
      expect(faqMatches.length).toBeLessThanOrEqual(5);
      for (const match of faqMatches) {
        const sentences = match[1]
          .split(/[.!?]+/)
          .map((s) => s.trim())
          .filter(Boolean);
        expect(sentences.length).toBeLessThanOrEqual(2);
      }
    });
  });

  describe("Projects & Case Studies (Phase 5)", () => {
    it("translates legacy project fields into plain client-benefit language within text budgets", () => {
      const legacy = formatPublicProject({
        slug: "the-vow-atelier-ecommerce-cms",
        title: "The Vow Atelier — Full-Stack E-Commerce Storefront & Admin CMS",
        category: "Full-Stack",
        summary:
          "Full-stack luxury bouquet storefront built with Next.js 16, PostgreSQL, Drizzle ORM, and NextAuth v5.",
        content:
          "<h2>01 // Problem Statement</h2><p>Collected pricing preferences and 5,860+ lines of TypeScript across 67 source files.</p>",
        metrics: "4-Step Configurator · 6-Stage Order CRM",
      });

      expect(legacy.title.split(/\s+/).length).toBeLessThanOrEqual(8);
      expect(legacy.cardDescription.split(/\s+/).length).toBeLessThanOrEqual(
        15
      );
      expect(legacy.heroSummary.split(/\s+/).length).toBeLessThanOrEqual(20);
      expect(legacy.whatsappMessage).toContain(legacy.title);
      expect(legacy.storySections.length).toBeGreaterThanOrEqual(3);

      const combined = [
        legacy.title,
        legacy.categoryLabel,
        legacy.highlightBadge,
        legacy.cardDescription,
        legacy.heroSummary,
        legacy.seoTitle,
        legacy.seoDescription,
        ...legacy.highlights,
        ...legacy.storySections.flatMap((s) => [
          s.step,
          s.heading,
          s.body,
          ...s.bullets,
        ]),
      ].join(" ");

      expect(/(?:₹|\$\d|pricing preferences|\bprice\b)/i.test(combined)).toBe(
        false
      );
      expect(
        /\b(?:Next\.js|PostgreSQL|Drizzle|NextAuth|Full-Stack|E-Commerce|CMS|CRM|5,860\+|67 source files)\b/i.test(
          combined
        )
      ).toBe(false);
    });

    it("enforces Phase 5 visual, plain-language, font-size, and tech-disclosure rules across project pages and components", () => {
      const files = [
        path.join(process.cwd(), "app", "(site)", "projects", "page.tsx"),
        path.join(
          process.cwd(),
          "app",
          "(site)",
          "projects",
          "[slug]",
          "page.tsx"
        ),
        path.join(process.cwd(), "components", "site", "project-card.tsx"),
        path.join(
          process.cwd(),
          "components",
          "site",
          "project-architecture-gallery.tsx"
        ),
      ];

      for (const filePath of files) {
        const source = fs.readFileSync(filePath, "utf8");
        expect(/\btext-xs\b/.test(source)).toBe(false);
        expect(/\btext-\[\d+(?:\.\d+)?(?:px|rem|em)\]/.test(source)).toBe(
          false
        );
        expect(/<img\b/i.test(source)).toBe(false);
        expect(/(?:₹|\$\d|pricing preferences)/i.test(source)).toBe(false);
        expect(
          /(?:24ms P99|48k evt\/s|99\.99% SLA|architecture breakdowns|Inspect Case Study|Back to Projects Directory|Schedule a Discussion|System Architecture Topology|5,860\+)/i.test(
            source
          )
        ).toBe(false);
      }

      const listSource = fs.readFileSync(files[0], "utf8");
      const detailSource = fs.readFileSync(files[1], "utf8");
      const cardSource = fs.readFileSync(files[2], "utf8");
      const gallerySource = fs.readFileSync(files[3], "utf8");

      expect(listSource).toMatch(/Selected Projects/i);
      expect(listSource).not.toContain("Backend & API");
      expect(listSource).not.toContain("AI & ML");
      for (const symbol of [
        "SectionHeader",
        "ProjectCard",
        "WhatsAppButton",
        "CtaStrip",
      ]) {
        expect(listSource).toContain(symbol);
      }

      expect(cardSource).not.toContain("techStack.map");

      for (const symbol of ["BrowserFrame", "PhoneFrame"]) {
        expect(gallerySource).toContain(symbol);
      }

      for (const symbol of [
        "ProjectArchitectureGallery",
        "SplitSection",
        "IllustrationCard",
        "BrowserFrame",
        "WhatsAppButton",
        "CtaStrip",
        "<details",
        "Tech details",
        "Built with:",
      ]) {
        expect(detailSource).toContain(symbol);
      }
    });
  });

  describe("About & Contact (Phase 6)", () => {
    it("prefixes optional Phone/WhatsApp into stored inquiry message without schema changes", async () => {
      const testIp = `test-ip-phone-${Date.now()}`;
      const rawMessage =
        "Hi! We run a bakery and need a website with online orders.";

      const withPhoneRes = await submitInquiry(
        {
          name: "Priya Baker",
          email: "priya@bakery.example",
          phone: "+91 98765 43210",
          projectType: "Business Websites",
          message: rawMessage,
        },
        testIp
      );
      expect(withPhoneRes.success).toBe(true);
      expect(withPhoneRes.inquiryId).toBeDefined();

      try {
        const saved = await prisma.inquiry.findUnique({
          where: { id: withPhoneRes.inquiryId },
        });
        expect(saved).not.toBeNull();
        expect(saved?.budget).toBeNull();
        expect(saved?.message).toBe(
          `Phone/WhatsApp: +91 98765 43210\n\n${rawMessage}`
        );
      } finally {
        if (withPhoneRes.inquiryId) {
          await prisma.inquiry.delete({
            where: { id: withPhoneRes.inquiryId },
          });
        }
      }

      const blankPhoneRes = await submitInquiry(
        {
          name: "Rohan Clinic",
          email: "rohan@clinic.example",
          phone: "   ",
          projectType: "Booking, Order and Customer Systems",
          message: rawMessage,
        },
        testIp
      );
      expect(blankPhoneRes.success).toBe(true);
      expect(blankPhoneRes.inquiryId).toBeDefined();

      try {
        const saved = await prisma.inquiry.findUnique({
          where: { id: blankPhoneRes.inquiryId },
        });
        expect(saved?.message).toBe(rawMessage);
        expect(saved?.message).not.toContain("Phone/WhatsApp:");
      } finally {
        if (blankPhoneRes.inquiryId) {
          await prisma.inquiry.delete({
            where: { id: blankPhoneRes.inquiryId },
          });
        }
      }
    });

    it("enforces Phase 6 visual, plain-language, and font-size rules on About page and founder asset", () => {
      const svgPath = path.join(
        process.cwd(),
        "public",
        "images",
        "about-founder.svg"
      );
      expect(fs.existsSync(svgPath)).toBe(true);
      const svgContent = fs.readFileSync(svgPath, "utf8");
      expect(svgContent).toContain('viewBox="0 0 800 800"');
      expect(svgContent).not.toContain("var(--");
      expect(/(?:₹|\$\d|price|pricing|affordable)/i.test(svgContent)).toBe(
        false
      );

      const aboutPath = path.join(
        process.cwd(),
        "app",
        "(site)",
        "about",
        "page.tsx"
      );
      const source = fs.readFileSync(aboutPath, "utf8");

      expect(/\btext-xs\b/.test(source)).toBe(false);
      expect(/\btext-\[\d+(?:\.\d+)?(?:px|rem|em)\]/.test(source)).toBe(false);
      expect(/<img\b/i.test(source)).toBe(false);
      expect(/(?:₹|\$\d|hourlyRate|pricing|\bprice\b)/i.test(source)).toBe(
        false
      );
      expect(
        /(?:skillsByCategory|Technical Stack|experiences\.map|Download CV|\/api\/resume|Type-Safe End-to-End|PostgreSQL|\bRBAC\b)/i.test(
          source
        )
      ).toBe(false);

      for (const symbol of [
        "OWNER_NAME",
        "BRAND_NAME",
        "SectionHeader",
        "SplitSection",
        "IllustrationCard",
        "IconBadge",
        "WhatsAppButton",
        "CtaStrip",
        "TestimonialsCarousel",
        "isNamedClientTestimonial",
        "TODO(owner)",
      ]) {
        expect(source).toContain(symbol);
      }
    });

    it("enforces Phase 6 WhatsApp-first, plain-language, service selector, FAQ, and font-size rules on Contact page and form", () => {
      const contactPath = path.join(
        process.cwd(),
        "app",
        "(site)",
        "contact",
        "page.tsx"
      );
      const formPath = path.join(
        process.cwd(),
        "components",
        "site",
        "contact-form.tsx"
      );

      const contactSource = fs.readFileSync(contactPath, "utf8");
      const formSource = fs.readFileSync(formPath, "utf8");

      for (const source of [contactSource, formSource]) {
        expect(/\btext-xs\b/.test(source)).toBe(false);
        expect(/\btext-\[\d+(?:\.\d+)?(?:px|rem|em)\]/.test(source)).toBe(
          false
        );
        expect(
          /(?:₹|\$\d|budgetOptions|DEFAULT_BUDGET_OPTIONS|Estimated Budget)/i.test(
            source
          )
        ).toBe(false);
        expect(
          /(?:Project Inquiry & Contact|Project Inquiry &amp; Contact|Work Email|Engagement Type|goals, stack, and target timeline|Send Project Inquiry|architectural scoping call|GitHub, Linear, and Slack|repositories, infrastructure configurations)/i.test(
            source
          )
        ).toBe(false);
      }

      for (const symbol of [
        "PUBLIC_SERVICES",
        'id="name"',
        'type="email"',
        'type="tel"',
        "<Textarea",
        'type="submit"',
      ]) {
        expect(formSource).toContain(symbol);
      }

      for (const symbol of [
        "SectionHeader",
        "WhatsAppButton",
        "CopyEmailCard",
        "FaqAccordion",
        "ContactForm",
      ]) {
        expect(contactSource).toContain(symbol);
      }

      const faqMatches = [...contactSource.matchAll(/\ba:\s*"([^"]+)"/g)];
      expect(faqMatches.length).toBeGreaterThan(0);
      expect(faqMatches.length).toBeLessThanOrEqual(5);
      for (const match of faqMatches) {
        const sentences = match[1]
          .split(/[.!?]+/)
          .map((s) => s.trim())
          .filter(Boolean);
        expect(sentences.length).toBeLessThanOrEqual(2);
      }
    });
  });

  describe("Blog & RSS Feed (Phase 7)", () => {
    it("translates legacy seeded posts into plain client-benefit language within text budgets and preserves custom admin posts", () => {
      const legacySlugs = [
        "fault-tolerant-hybrid-commerce-nextjs-drizzle-whatsapp",
        "nextjs-edge-compatible-auth-pluggable-cloud-storage",
        "building-production-ready-web-applications-with-nextjs",
      ];

      const pricePattern = /(?:₹|\$\d|\bprice\b|\bpricing\b|\baffordable\b)/i;
      const jargonPattern =
        /\b(?:Next\.js|PostgreSQL|Drizzle|NextAuth|Zod|Suspense|CMS|CRM|API|SSR|JSON-LD|Redis)\b/i;

      for (const slug of legacySlugs) {
        const display = formatPublicPost({
          slug,
          title: "Legacy Next.js & PostgreSQL Engineering Article",
          excerpt:
            "Deep dive into Drizzle ORM, NextAuth v5, Redis caching, and SSR APIs.",
          contentHtml: "<h2>Next.js Internals</h2><p>PostgreSQL and Drizzle.</p>",
          tags: [
            { tag: { slug: "nextjs", name: "Next.js" } },
            { tag: { slug: "architecture", name: "Architecture" } },
          ],
        });

        expect(display.title.split(/\s+/).length).toBeLessThanOrEqual(8);
        expect(display.cardExcerpt.split(/\s+/).length).toBeLessThanOrEqual(15);
        expect(display.leadExcerpt.split(/\s+/).length).toBeLessThanOrEqual(20);
        expect(display.hasCoverPhoto).toBe(false);
        expect(display.tags.length).toBeGreaterThan(0);

        const fallbackPath = path.join(
          process.cwd(),
          "public",
          display.imageSrc.replace(/^\//, "")
        );
        expect(fs.existsSync(fallbackPath)).toBe(true);

        const combined = [
          display.title,
          display.cardExcerpt,
          display.leadExcerpt,
          display.contentHtml,
          display.seoTitle,
          display.seoDescription,
          display.imageAlt,
          ...display.tags.map((t) => t.label),
        ].join(" ");

        expect(pricePattern.test(combined)).toBe(false);
        expect(jargonPattern.test(combined)).toBe(false);
      }

      const customHtml =
        "<h2>Local bakery story</h2><p>Customers now order birthday cakes online.</p>";
      const customPost = formatPublicPost({
        slug: "how-our-local-bakery-grew-online-orders",
        title: "How our local bakery grew online orders",
        excerpt:
          "Simple website changes that helped local shoppers place cake orders on WhatsApp.",
        contentHtml: customHtml,
        coverMedia: {
          url: "https://res.cloudinary.com/demo/image/upload/v1/bakery-cover.webp",
          alt: "Fresh cakes displayed on a phone screen",
        },
        tags: [{ tag: { slug: "local-growth", name: "Local Growth" } }],
      });

      expect(customPost.hasCoverPhoto).toBe(true);
      expect(customPost.imageSrc).toBe(
        "https://res.cloudinary.com/demo/image/upload/v1/bakery-cover.webp"
      );
      expect(customPost.imageAlt).toBe("Fresh cakes displayed on a phone screen");
      expect(customPost.contentHtml).toBe(customHtml);
      expect(customPost.tags[0]?.label).toBe("Local Growth");
    });

    it("enforces Phase 7 visual, plain-language, font-size, and RSS feed rules across blog files", async () => {
      const files = [
        path.join(process.cwd(), "app", "(site)", "blog", "page.tsx"),
        path.join(process.cwd(), "app", "(site)", "blog", "[slug]", "page.tsx"),
        path.join(process.cwd(), "components", "site", "blog-explorer.tsx"),
        path.join(process.cwd(), "app", "feed.xml", "route.ts"),
      ];

      for (const filePath of files) {
        const source = fs.readFileSync(filePath, "utf8");
        expect(/\btext-xs\b/.test(source)).toBe(false);
        expect(/\btext-\[\d+(?:\.\d+)?(?:px|rem|em)\]/.test(source)).toBe(
          false
        );
        expect(/<img\b/i.test(source)).toBe(false);
        expect(/(?:₹|\$\d|\bpricing\b)/i.test(source)).toBe(false);
        expect(
          /(?:Engineering Blog|Back to Engineering Blog|Engineering Articles & Insights|Next\.js internals|PostgreSQL scalability|systems architecture)/i.test(
            source
          )
        ).toBe(false);
      }

      const listSource = fs.readFileSync(files[0], "utf8");
      const detailSource = fs.readFileSync(files[1], "utf8");
      const explorerSource = fs.readFileSync(files[2], "utf8");

      for (const symbol of [
        "SectionHeader",
        "BlogExplorer",
        "WhatsAppButton",
        "CtaStrip",
      ]) {
        expect(listSource).toContain(symbol);
      }
      expect(listSource).toMatch(/Blog & Website Guides/i);

      for (const symbol of ["Image", "formatPublicPost"]) {
        expect(explorerSource).toContain(symbol);
      }
      expect(explorerSource).not.toContain("post.views");

      for (const symbol of [
        "Image",
        "ReadingProgress",
        "LikeButton",
        "ShareArticleButton",
        "ArticleJsonLd",
        "ArticleContent",
        "OWNER_NAME",
        "CtaStrip",
        "formatPublicPost",
      ]) {
        expect(detailSource).toContain(symbol);
      }

      const rssResponse = await getRssFeed();
      expect(rssResponse.status).toBe(200);
      const xml = await rssResponse.text();
      expect(xml).toContain(BRAND_NAME);
      const visibleRssText = xml
        .replace(/<link>[\s\S]*?<\/link>/gi, "")
        .replace(/<guid[^>]*>[\s\S]*?<\/guid>/gi, "");
      expect(
        /\b(?:Next\.js|PostgreSQL|Drizzle|NextAuth|Engineering)\b/i.test(
          visibleRssText
        )
      ).toBe(false);
    });
  });

  describe("Polish, SEO & Final Site-Wide QA (Phase 8)", () => {
    function collectTsFiles(dir: string): string[] {
      const results: string[] = [];
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          results.push(...collectTsFiles(fullPath));
        } else if (entry.isFile() && /\.(?:ts|tsx)$/.test(entry.name)) {
          results.push(fullPath);
        }
      }
      return results;
    }

    it("provides a plain-language Server Component 404 page with WhatsApp, Home, and Projects links", () => {
      const notFoundPath = path.join(process.cwd(), "app", "not-found.tsx");
      expect(fs.existsSync(notFoundPath)).toBe(true);

      const source = fs.readFileSync(notFoundPath, "utf8");
      expect(source).not.toMatch(/["']use client["']/);
      expect(source).toContain("export const metadata");
      expect(source).toContain("WhatsAppButton");
      expect(source).toContain('href="/"');
      expect(source).toContain('href="/projects"');
      expect(source).not.toMatch(/\btext-xs\b/);
      expect(source).not.toMatch(/\btext-\[\d+(?:\.\d+)?(?:px|rem|em)\]/);
      expect(source).not.toMatch(/<img\b/i);
      expect(source).not.toMatch(/(?:₹|\$\d|\bprice\b|\bpricing\b|\baffordable\b)/i);
    });

    it("generates a valid 1200x630 PNG default Open Graph image without a runtime segment export", async () => {
      const ogPath = path.join(process.cwd(), "app", "opengraph-image.tsx");
      expect(fs.existsSync(ogPath)).toBe(true);
      const source = fs.readFileSync(ogPath, "utf8");
      expect(source).not.toMatch(/export\s+const\s+runtime\b/);

      expect(ogSize).toEqual({ width: 1200, height: 630 });
      expect(ogContentType).toBe("image/png");
      expect(ogAlt).toContain(BRAND_NAME);

      const response = await OpenGraphImage();
      expect(response.status).toBe(200);
      expect(response.headers.get("content-type")).toContain("image/png");

      const bytes = new Uint8Array(await response.arrayBuffer());
      expect(bytes.byteLength).toBeGreaterThan(1000);
      // PNG file signature: 89 50 4E 47
      expect(Array.from(bytes.slice(0, 4))).toEqual([0x89, 0x50, 0x4e, 0x47]);
    });

    it("passes site-wide font-size, no-price, no-raw-img, accessibility, and SVG asset audits", () => {
      const root = process.cwd();
      const publicFiles = [
        path.join(root, "app", "layout.tsx"),
        path.join(root, "app", "not-found.tsx"),
        path.join(root, "app", "opengraph-image.tsx"),
        path.join(root, "app", "sitemap.ts"),
        path.join(root, "app", "robots.ts"),
        path.join(root, "app", "feed.xml", "route.ts"),
        ...collectTsFiles(path.join(root, "app", "(site)")),
        ...collectTsFiles(path.join(root, "components", "site")),
      ];

      expect(publicFiles.length).toBeGreaterThan(20);

      const priceRegex =
        /(?:₹|\$\d|hourlyRate|projectStartingRate|retainerMonthlyRate|advisoryWeeklyRate|budgetOptions|DEFAULT_BUDGET_OPTIONS|\baffordable\b|\bpricing\b)/i;
      const inventedMetricRegex =
        /(?:24ms P99|48k evt\/s|99\.99% SLA|sub-50ms|5,860\+)/i;

      for (const filePath of publicFiles) {
        const source = fs.readFileSync(filePath, "utf8");
        expect(/\btext-xs\b/.test(source), `text-xs found in ${filePath}`).toBe(
          false
        );
        expect(
          /\btext-\[\d+(?:\.\d+)?(?:px|rem|em)\]/.test(source),
          `arbitrary font size found in ${filePath}`
        ).toBe(false);
        expect(/<img\b/i.test(source), `raw <img> found in ${filePath}`).toBe(
          false
        );
        expect(
          priceRegex.test(source),
          `price/rate/budget token found in ${filePath}`
        ).toBe(false);
        expect(
          inventedMetricRegex.test(source),
          `invented metric found in ${filePath}`
        ).toBe(false);
      }

      // Mobile dock + FloatingWhatsApp + Footer bottom clearance
      const floatingSource = fs.readFileSync(
        path.join(root, "components", "site", "floating-whatsapp.tsx"),
        "utf8"
      );
      const footerSource = fs.readFileSync(
        path.join(root, "components", "site", "footer.tsx"),
        "utf8"
      );
      expect(floatingSource).toContain("5.5rem");
      expect(floatingSource).toContain("safe-area-inset-bottom");
      expect(footerSource).toContain("pb-24");
      expect(footerSource).toContain("PUBLIC_SERVICES");
      expect(footerSource).toContain("/services#${service.slug}");

      // All public/images/*.svg files must have viewBox, zero CSS vars, and zero prices
      const imagesDir = path.join(root, "public", "images");
      const svgFiles = fs
        .readdirSync(imagesDir)
        .filter((f) => f.endsWith(".svg"));
      expect(svgFiles.length).toBeGreaterThanOrEqual(8);
      for (const file of svgFiles) {
        const svg = fs.readFileSync(path.join(imagesDir, file), "utf8");
        expect(svg, `missing viewBox in ${file}`).toContain('viewBox="');
        expect(svg, `CSS custom property in ${file}`).not.toContain("var(--");
        expect(priceRegex.test(svg), `price token in ${file}`).toBe(false);
      }
    });

    it("verifies SEO metadata, robots.txt, and JSON-LD structured data completeness", () => {
      const rootLayout = fs.readFileSync(
        path.join(process.cwd(), "app", "layout.tsx"),
        "utf8"
      );
      expect(rootLayout).toContain("metadataBase");
      expect(rootLayout).toContain("openGraph:");
      expect(rootLayout).toContain("twitter:");

      const robotsConfig = robots();
      expect(robotsConfig.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
      const rules = Array.isArray(robotsConfig.rules)
        ? robotsConfig.rules
        : [robotsConfig.rules];
      expect(rules[0]?.disallow).toContain("/admin/");
      expect(rules[0]?.disallow).toContain("/api/");

      const extractSchema = (el: React.ReactElement) => {
        const html = renderToStaticMarkup(el);
        const match = html.match(
          /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
        );
        expect(match).not.toBeNull();
        return JSON.parse(match![1]);
      };

      const org = extractSchema(React.createElement(OrganizationJsonLd));
      expect(org["@type"]).toBe("Organization");
      expect(org.name).toBe(BRAND_NAME);
      expect(JSON.stringify(org)).not.toMatch(/\bOffer\b|\bprice\b/i);

      const person = extractSchema(React.createElement(PersonJsonLd));
      expect(person["@type"]).toBe("Person");
      expect(person.worksFor?.name).toBe(BRAND_NAME);

      const article = extractSchema(
        React.createElement(ArticleJsonLd, {
          title: "Fast business websites",
          description: "Plain-language guide",
          publishedAt: "2026-01-01T00:00:00.000Z",
          url: `${SITE_URL}/blog/fast-business-websites`,
        })
      );
      expect(article["@type"]).toBe("BlogPosting");
      expect(article.image).toBe(`${SITE_URL}/opengraph-image`);
      expect(article.publisher?.name).toBe(BRAND_NAME);

      const project = extractSchema(
        React.createElement(ProjectJsonLd, {
          title: "The Vow Atelier",
          description: "Custom bouquet builder",
          url: `${SITE_URL}/projects/the-vow-atelier-ecommerce-cms`,
        })
      );
      expect(project["@type"]).toBe("CreativeWork");
      expect(project.creator?.name).toBe(BRAND_NAME);
      expect(JSON.stringify(project)).not.toMatch(/\bOffer\b|\bprice\b/i);
    });
  });
});
