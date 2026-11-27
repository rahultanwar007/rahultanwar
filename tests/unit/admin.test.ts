import { describe, it, expect, vi } from "vitest";

// Mock DAL to simulate authenticated admin
vi.mock("@/lib/dal", () => ({
  requireAdmin: vi.fn().mockResolvedValue({
    id: "test-admin",
    name: "Rahul Tanwar",
    email: "rahul@tnwr.in",
    role: "ADMIN",
  }),
  getCurrentUser: vi.fn().mockResolvedValue({
    id: "test-admin",
    name: "Rahul Tanwar",
    email: "rahul@tnwr.in",
    role: "ADMIN",
  }),
}));

import {
  createProjectAction,
  updateProjectAction,
  deleteProjectAction,
  createPostAction,
  updatePostAction,
  deletePostAction,
  updateInquiryStatusAction,
  deleteInquiryAction,
  updateSiteSettingsAction,
  createServiceAction,
  updateServiceAction,
  deleteServiceAction,
  createSkillAction,
  deleteSkillAction,
  createExperienceAction,
  deleteExperienceAction,
  createTestimonialAction,
  deleteTestimonialAction,
  deleteSubscriberAction,
  toggleSubscriberStatusAction,
} from "@/lib/actions/admin";
import { prisma } from "@/lib/prisma";

describe("Phase 6: Admin Dashboard Actions", () => {
  describe("Project CRUD", () => {
    let createdProjectId = "";

    it("creates a new project with auto-generated slug", async () => {
      const res = await createProjectAction({
        title: "Test Platform MVP " + Date.now(),
        summary: "A high-performance scalable web platform built with Next.js.",
        category: "fullstack",
        techStack: ["Next.js", "TypeScript", "PostgreSQL"],
        status: "PUBLISHED",
      });

      expect(res.success).toBe(true);
      expect(res.project).toBeDefined();
      expect(res.project.slug).toContain("test-platform-mvp");
      createdProjectId = res.project.id;
    });

    it("updates an existing project", async () => {
      const res = await updateProjectAction(createdProjectId, {
        summary: "Updated summary for testing.",
        featured: true,
      });

      expect(res.success).toBe(true);
      expect(res.project.summary).toBe("Updated summary for testing.");
      expect(res.project.featured).toBe(true);
    });

    it("deletes a project", async () => {
      const res = await deleteProjectAction(createdProjectId);
      expect(res.success).toBe(true);

      const check = await prisma.project.findUnique({
        where: { id: createdProjectId },
      });
      expect(check).toBeNull();
    });
  });

  describe("Post CRUD", () => {
    let createdPostId = "";

    it("creates a new blog post with computed reading time and tags", async () => {
      const res = await createPostAction({
        title: "Test Article " + Date.now(),
        excerpt: "An in-depth guide on full-stack architecture and Redis caching.",
        contentHtml: "<h2>Hello World</h2><p>This is a complete testing paragraph with several words to calculate reading time properly.</p>",
        tags: ["Architecture", "Testing"],
        status: "PUBLISHED",
      });

      expect(res.success).toBe(true);
      expect(res.post).toBeDefined();
      expect(res.post.readingTime).toBeDefined();
      expect(res.post.readingTime).toContain("read");
      createdPostId = res.post.id;
    });

    it("updates a blog post", async () => {
      const res = await updatePostAction(createdPostId, {
        title: "Updated Article Title",
      });

      expect(res.success).toBe(true);
      expect(res.post.title).toBe("Updated Article Title");
    });

    it("deletes a blog post", async () => {
      const res = await deletePostAction(createdPostId);
      expect(res.success).toBe(true);

      const check = await prisma.post.findUnique({
        where: { id: createdPostId },
      });
      expect(check).toBeNull();
    });
  });

  describe("Inquiries Management", () => {
    it("updates inquiry status and deletes", async () => {
      // 1. Create temporary inquiry
      const inq = await prisma.inquiry.create({
        data: {
          name: "Test Lead",
          email: "lead@example.com",
          projectType: "Full-Stack Web App",
          budget: "$3,000 - $5,000",
          message: "Looking for an MVP build.",
          status: "NEW",
        },
      });

      // 2. Update status
      const updateRes = await updateInquiryStatusAction(inq.id, "REPLIED");
      expect(updateRes.success).toBe(true);
      expect(updateRes.inquiry.status).toBe("REPLIED");

      // 3. Delete inquiry
      const delRes = await deleteInquiryAction(inq.id);
      expect(delRes.success).toBe(true);

      const check = await prisma.inquiry.findUnique({ where: { id: inq.id } });
      expect(check).toBeNull();
    });
  });

  describe("Site Settings", () => {
    it("updates singleton site settings", async () => {
      const res = await updateSiteSettingsAction({
        availableForWork: true,
        availabilityText: "Available for new projects Q1",
      });

      expect(res.success).toBe(true);
      expect(res.settings.availabilityText).toBe("Available for new projects Q1");
    });
  });

  describe("Content Management", () => {
    it("creates, updates, and deletes a service", async () => {
      const created = await createServiceAction({
        title: "Test AI Consulting",
        description: "Advising teams on Next.js 16 and AI architectures.",
        icon: "Bot",
        badge: "Most Popular",
        price: "₹14,999",
        features: ["Audits", "Architecture"],
      });
      expect(created.success).toBe(true);
      expect(created.service.title).toBe("Test AI Consulting");
      expect(created.service.price).toBe("₹14,999");
      expect(created.service.badge).toBe("Most Popular");

      const updated = await updateServiceAction(created.service.id, {
        price: "₹24,999",
        badge: "Most Advanced",
      });
      expect(updated.success).toBe(true);
      expect(updated.service.price).toBe("₹24,999");

      const del = await deleteServiceAction(created.service.id);
      expect(del.success).toBe(true);
    });

    it("creates and deletes a skill", async () => {
      const created = await createSkillAction({
        name: "Test Vitest",
        category: "Testing",
        level: 95,
      });
      expect(created.success).toBe(true);

      const del = await deleteSkillAction(created.skill.id);
      expect(del.success).toBe(true);
    });

    it("creates and deletes an experience entry", async () => {
      const created = await createExperienceAction({
        role: "Test Staff Engineer",
        company: "Test Corp",
        period: "2025 - Present",
        description: "Leading Next.js architectures.",
      });
      expect(created.success).toBe(true);

      const del = await deleteExperienceAction(created.experience.id);
      expect(del.success).toBe(true);
    });

    it("creates and deletes a testimonial", async () => {
      const created = await createTestimonialAction({
        clientName: "Test CTO",
        clientRole: "Founder",
        company: "Acme AI",
        content: "Outstanding engineer with deep Next.js knowledge.",
        rating: 5,
      });
      expect(created.success).toBe(true);

      const del = await deleteTestimonialAction(created.testimonial.id);
      expect(del.success).toBe(true);
    });
  });

  describe("Subscriber Management", () => {
    it("toggles and deletes a subscriber", async () => {
      const sub = await prisma.subscriber.create({
        data: {
          email: "admin_test_sub@example.com",
          subscribed: true,
        },
      });

      const toggled = await toggleSubscriberStatusAction(sub.id, false);
      expect(toggled.success).toBe(true);
      expect(toggled.subscriber.subscribed).toBe(false);

      const del = await deleteSubscriberAction(sub.id);
      expect(del.success).toBe(true);
    });
  });
});

