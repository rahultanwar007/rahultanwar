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
import { GET as getRssFeed } from "@/app/feed.xml/route";

describe("Phase 5: Public Site & SEO", () => {
  describe("Site Queries", () => {
    it("retrieves site settings singleton", async () => {
      const settings = await getSiteSettings();
      expect(settings).not.toBeNull();
      expect(settings?.email).toBe("tanwar.rahul95@gmail.com");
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

      // 2. Valid input
      const validRes = await submitInquiry(
        {
          name: "Alice Founder",
          email: "alice@startup.com",
          projectType: "Startup MVP",
          budget: "$3,000 - $5,000",
          message:
            "Hello! We are building an AI SaaS MVP and need a full-stack engineer.",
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
      expect(xml).toContain("Rahul Tanwar");
    });
  });
});
