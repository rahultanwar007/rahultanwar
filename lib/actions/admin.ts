"use server";

import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { requireAdmin } from "@/lib/dal";
import { getStorage } from "@/lib/storage";
import { recaptureProjectScreenshots } from "@/lib/screenshot-sync";
import slugify from "slugify";
import readingTime from "reading-time";
import { z } from "zod";

function makeSlug(text: string): string {
  return slugify(text, { lower: true, strict: true, trim: true });
}

function safeRevalidateTag(...tags: string[]) {
  try {
    for (const tag of tags) {
      // Next.js 16 prefers revalidateTag(tag, "max")
      (revalidateTag as (tag: string, profile?: string) => void)(tag, "max");
    }
  } catch {
    // No-op outside Next.js request/static generation store context (e.g. unit tests)
  }
}

// ──────────────────────────────────────────
// 1. Projects
// ──────────────────────────────────────────

const projectSchema = z.object({
  title: z.string().min(2, "Title is required"),
  slug: z.string().optional(),
  summary: z.string().min(10, "Summary must be at least 10 characters"),
  content: z.string().optional(),
  category: z.string().min(2, "Category is required"),
  techStack: z.array(z.string()).default([]),
  metrics: z.string().optional(),
  liveUrl: z.string().url().optional().or(z.literal("")),
  repoUrl: z.string().url().optional().or(z.literal("")),
  featured: z.boolean().default(false),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("PUBLISHED"),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  coverMediaId: z.string().optional(),
  mobileCoverMediaId: z.string().optional(),
});

export type ProjectInput = z.input<typeof projectSchema>;

export async function createProjectAction(data: ProjectInput) {
  await requireAdmin();

  const validated = projectSchema.parse(data);
  const slug = validated.slug && validated.slug.trim() !== ""
    ? makeSlug(validated.slug)
    : makeSlug(validated.title);

  const project = await prisma.project.create({
    data: {
      title: validated.title,
      slug,
      summary: validated.summary,
      content: validated.content || "",
      category: validated.category,
      techStack: validated.techStack,
      metrics: validated.metrics || null,
      liveUrl: validated.liveUrl || null,
      repoUrl: validated.repoUrl || null,
      featured: validated.featured,
      status: validated.status,
      seoTitle: validated.seoTitle || null,
      seoDescription: validated.seoDescription || null,
      coverMediaId: validated.coverMediaId || null,
      mobileCoverMediaId: validated.mobileCoverMediaId || null,
      publishedAt: validated.status === "PUBLISHED" ? new Date() : null,
    },
  });

  safeRevalidateTag("projects", "homepage");
  return { success: true, project };
}

export async function updateProjectAction(id: string, data: Partial<ProjectInput>) {
  await requireAdmin();

  const current = await prisma.project.findUnique({ where: { id } });
  if (!current) throw new Error("Project not found");

  const slug = data.slug ? makeSlug(data.slug) : current.slug;

  const project = await prisma.project.update({
    where: { id },
    data: {
      ...data,
      slug,
      liveUrl: data.liveUrl !== undefined ? data.liveUrl || null : undefined,
      repoUrl: data.repoUrl !== undefined ? data.repoUrl || null : undefined,
      metrics: data.metrics !== undefined ? data.metrics || null : undefined,
      coverMediaId:
        data.coverMediaId !== undefined ? data.coverMediaId || null : undefined,
      mobileCoverMediaId:
        data.mobileCoverMediaId !== undefined
          ? data.mobileCoverMediaId || null
          : undefined,
    },
  });

  safeRevalidateTag("projects", `project:${project.slug}`, "homepage");
  return { success: true, project };
}

export async function captureProjectScreenshotsAction(id: string) {
  await requireAdmin();
  const project = await recaptureProjectScreenshots(id);
  return { success: true, project };
}

export async function deleteProjectAction(id: string) {
  await requireAdmin();

  const project = await prisma.project.delete({
    where: { id },
  });

  safeRevalidateTag("projects", `project:${project.slug}`, "homepage");
  return { success: true };
}

// ──────────────────────────────────────────
// 2. Posts (Blog)
// ──────────────────────────────────────────

const postSchema = z.object({
  title: z.string().min(2, "Title is required"),
  slug: z.string().optional(),
  excerpt: z.string().min(10, "Excerpt is required"),
  contentHtml: z.string().min(10, "Content is required"),
  contentJson: z.any().optional(),
  tags: z.array(z.string()).default([]), // tag names or slugs
  status: z.enum(["DRAFT", "PUBLISHED"]).default("PUBLISHED"),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  coverMediaId: z.string().optional(),
});

export type PostInput = z.input<typeof postSchema>;

export async function createPostAction(data: PostInput) {
  await requireAdmin();

  const validated = postSchema.parse(data);
  const slug = validated.slug && validated.slug.trim() !== ""
    ? makeSlug(validated.slug)
    : makeSlug(validated.title);

  const stats = readingTime(validated.contentHtml);

  // Upsert tags
  const tagConnects: { tagId: string }[] = [];
  for (const tagName of validated.tags) {
    const tagSlug = makeSlug(tagName);
    const tag = await prisma.tag.upsert({
      where: { slug: tagSlug },
      update: { name: tagName },
      create: { name: tagName, slug: tagSlug },
    });
    tagConnects.push({ tagId: tag.id });
  }

  const post = await prisma.post.create({
    data: {
      title: validated.title,
      slug,
      excerpt: validated.excerpt,
      contentHtml: validated.contentHtml,
      contentJson: validated.contentJson ? (validated.contentJson as Prisma.InputJsonValue) : Prisma.JsonNull,
      readingTime: stats.text,
      status: validated.status,
      seoTitle: validated.seoTitle || null,
      seoDescription: validated.seoDescription || null,
      coverMediaId: validated.coverMediaId || null,
      publishedAt: validated.status === "PUBLISHED" ? new Date() : null,
      tags: {
        create: tagConnects,
      },
    },
  });

  safeRevalidateTag("posts", "tags", "homepage");
  return { success: true, post };
}

export async function updatePostAction(id: string, data: Partial<PostInput>) {
  await requireAdmin();

  const current = await prisma.post.findUnique({
    where: { id },
    include: { tags: true },
  });
  if (!current) throw new Error("Post not found");

  const slug = data.slug ? makeSlug(data.slug) : current.slug;
  const stats = data.contentHtml ? readingTime(data.contentHtml) : null;

  // If tags provided, reset PostTag relations
  if (data.tags) {
    await prisma.postTag.deleteMany({ where: { postId: id } });
    for (const tagName of data.tags) {
      const tagSlug = makeSlug(tagName);
      const tag = await prisma.tag.upsert({
        where: { slug: tagSlug },
        update: { name: tagName },
        create: { name: tagName, slug: tagSlug },
      });
      await prisma.postTag.create({
        data: { postId: id, tagId: tag.id },
      });
    }
  }

  const post = await prisma.post.update({
    where: { id },
    data: {
      title: data.title,
      slug,
      excerpt: data.excerpt,
      contentHtml: data.contentHtml,
      contentJson: data.contentJson !== undefined
        ? (data.contentJson ? (data.contentJson as Prisma.InputJsonValue) : Prisma.JsonNull)
        : undefined,
      status: data.status,
      readingTime: stats ? stats.text : current.readingTime,
      seoTitle: data.seoTitle,
      seoDescription: data.seoDescription,
      coverMediaId: data.coverMediaId,
    },
  });

  safeRevalidateTag("posts", `post:${post.slug}`, "tags", "homepage");
  return { success: true, post };
}

export async function deletePostAction(id: string) {
  await requireAdmin();

  const post = await prisma.post.delete({
    where: { id },
  });

  safeRevalidateTag("posts", `post:${post.slug}`, "tags", "homepage");
  return { success: true };
}

// ──────────────────────────────────────────
// 3. Media
// ──────────────────────────────────────────

export async function uploadMediaAction(formData: FormData) {
  await requireAdmin();

  const file = formData.get("file") as File | null;
  const alt = (formData.get("alt") as string) || "";
  const folder = (formData.get("folder") as string) || "portfolio";

  if (!file || file.size === 0) {
    throw new Error("No file uploaded");
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const storage = getStorage();

  const uploadResult = await storage.upload(buffer, {
    folder,
    filename: file.name,
    contentType: file.type || "application/octet-stream",
  });

  const media = await prisma.media.create({
    data: {
      provider: storage.name,
      key: uploadResult.key,
      url: uploadResult.url,
      width: uploadResult.width,
      height: uploadResult.height,
      mimeType: uploadResult.mimeType,
      size: uploadResult.size,
      alt,
    },
  });

  return { success: true, media };
}

export async function deleteMediaAction(id: string) {
  await requireAdmin();

  const media = await prisma.media.findUnique({ where: { id } });
  if (!media) throw new Error("Media not found");

  const storage = getStorage();
  try {
    await storage.delete(media.key);
  } catch (err) {
    console.warn("[admin] Error deleting file from storage:", err);
  }

  await prisma.media.delete({ where: { id } });
  return { success: true };
}

// ──────────────────────────────────────────
// 4. Inquiries
// ──────────────────────────────────────────

export async function updateInquiryStatusAction(
  id: string,
  status: "NEW" | "READ" | "REPLIED" | "ARCHIVED"
) {
  await requireAdmin();

  const inquiry = await prisma.inquiry.update({
    where: { id },
    data: { status },
  });

  safeRevalidateTag("inquiries");
  return { success: true, inquiry };
}

export async function deleteInquiryAction(id: string) {
  await requireAdmin();

  await prisma.inquiry.delete({ where: { id } });
  safeRevalidateTag("inquiries");
  return { success: true };
}

// ──────────────────────────────────────────
// 5. Site Settings
// ──────────────────────────────────────────

export async function updateSiteSettingsAction(data: {
  heroTitle?: string;
  heroSubtitle?: string;
  availableForWork?: boolean;
  availabilityText?: string;
  email?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  defaultSeoTitle?: string;
  defaultSeoDescription?: string;
  hourlyRate?: string;
  projectStartingRate?: string;
  retainerMonthlyRate?: string;
  advisoryWeeklyRate?: string;
  budgetOptions?: string[];
}) {
  await requireAdmin();

  const settings = await prisma.siteSettings.upsert({
    where: { id: "singleton" },
    update: data,
    create: {
      id: "singleton",
      ...data,
    },
  });

  safeRevalidateTag("settings", "homepage");
  return { success: true, settings };
}

// ──────────────────────────────────────────
// 6. Content: Services, Skills, Experience, Testimonials
// ──────────────────────────────────────────

const serviceSchema = z.object({
  title: z.string().min(2, "Title is required"),
  slug: z.string().optional(),
  description: z.string().min(5, "Description is required"),
  icon: z.string().default("Zap"),
  badge: z.string().optional().nullable(),
  price: z.string().optional().nullable(),
  features: z.array(z.string()).default([]),
  order: z.number().int().default(0),
  visible: z.boolean().default(true),
});

export type ServiceInput = z.input<typeof serviceSchema>;

export async function createServiceAction(data: ServiceInput) {
  await requireAdmin();
  const validated = serviceSchema.parse(data);
  const slug = validated.slug && validated.slug.trim() !== ""
    ? makeSlug(validated.slug)
    : makeSlug(validated.title);

  const service = await prisma.service.create({
    data: {
      ...validated,
      slug,
    },
  });

  safeRevalidateTag("services", "homepage");
  return { success: true, service };
}

export async function updateServiceAction(id: string, data: Partial<ServiceInput>) {
  await requireAdmin();
  const current = await prisma.service.findUnique({ where: { id } });
  if (!current) throw new Error("Service not found");

  const slug = data.slug ? makeSlug(data.slug) : current.slug;
  const service = await prisma.service.update({
    where: { id },
    data: {
      ...data,
      slug,
    },
  });

  safeRevalidateTag("services", "homepage");
  return { success: true, service };
}

export async function deleteServiceAction(id: string) {
  await requireAdmin();
  await prisma.service.delete({ where: { id } });
  safeRevalidateTag("services", "homepage");
  return { success: true };
}

// Skills
const skillSchema = z.object({
  name: z.string().min(1, "Skill name is required"),
  category: z.string().min(1, "Category is required"),
  level: z.number().int().min(1).max(100).optional().nullable(),
  icon: z.string().optional().nullable(),
  order: z.number().int().default(0),
  visible: z.boolean().default(true),
});

export type SkillInput = z.input<typeof skillSchema>;

export async function createSkillAction(data: SkillInput) {
  await requireAdmin();
  const validated = skillSchema.parse(data);
  const skill = await prisma.skill.create({
    data: {
      name: validated.name,
      category: validated.category,
      level: validated.level || null,
      icon: validated.icon || null,
      order: validated.order,
      visible: validated.visible,
    },
  });

  safeRevalidateTag("skills", "homepage");
  return { success: true, skill };
}

export async function updateSkillAction(id: string, data: Partial<SkillInput>) {
  await requireAdmin();
  const skill = await prisma.skill.update({
    where: { id },
    data,
  });

  safeRevalidateTag("skills", "homepage");
  return { success: true, skill };
}

export async function deleteSkillAction(id: string) {
  await requireAdmin();
  await prisma.skill.delete({ where: { id } });
  safeRevalidateTag("skills", "homepage");
  return { success: true };
}

// Experience
const experienceSchema = z.object({
  role: z.string().min(2, "Role is required"),
  company: z.string().min(2, "Company is required"),
  location: z.string().optional().nullable(),
  period: z.string().min(2, "Period is required"),
  description: z.string().min(5, "Description is required"),
  achievements: z.array(z.string()).default([]),
  skills: z.array(z.string()).default([]),
  order: z.number().int().default(0),
  visible: z.boolean().default(true),
});

export type ExperienceInput = z.input<typeof experienceSchema>;

export async function createExperienceAction(data: ExperienceInput) {
  await requireAdmin();
  const validated = experienceSchema.parse(data);
  const exp = await prisma.experience.create({
    data: {
      role: validated.role,
      company: validated.company,
      location: validated.location || null,
      period: validated.period,
      description: validated.description,
      achievements: validated.achievements,
      skills: validated.skills,
      order: validated.order,
      visible: validated.visible,
    },
  });

  safeRevalidateTag("experience", "homepage");
  return { success: true, experience: exp };
}

export async function updateExperienceAction(id: string, data: Partial<ExperienceInput>) {
  await requireAdmin();
  const exp = await prisma.experience.update({
    where: { id },
    data,
  });

  safeRevalidateTag("experience", "homepage");
  return { success: true, experience: exp };
}

export async function deleteExperienceAction(id: string) {
  await requireAdmin();
  await prisma.experience.delete({ where: { id } });
  safeRevalidateTag("experience", "homepage");
  return { success: true };
}

// Testimonials
const testimonialSchema = z.object({
  clientName: z.string().min(2, "Client name is required"),
  clientRole: z.string().min(2, "Role is required"),
  company: z.string().min(2, "Company is required"),
  content: z.string().min(5, "Content is required"),
  avatarUrl: z.string().optional().nullable(),
  rating: z.number().int().min(1).max(5).default(5),
  order: z.number().int().default(0),
  visible: z.boolean().default(true),
});

export type TestimonialInput = z.input<typeof testimonialSchema>;

export async function createTestimonialAction(data: TestimonialInput) {
  await requireAdmin();
  const validated = testimonialSchema.parse(data);
  const testimonial = await prisma.testimonial.create({
    data: {
      clientName: validated.clientName,
      clientRole: validated.clientRole,
      company: validated.company,
      content: validated.content,
      avatarUrl: validated.avatarUrl || null,
      rating: validated.rating,
      order: validated.order,
      visible: validated.visible,
    },
  });

  safeRevalidateTag("testimonials", "homepage");
  return { success: true, testimonial };
}

export async function updateTestimonialAction(id: string, data: Partial<TestimonialInput>) {
  await requireAdmin();
  const testimonial = await prisma.testimonial.update({
    where: { id },
    data,
  });

  safeRevalidateTag("testimonials", "homepage");
  return { success: true, testimonial };
}

export async function deleteTestimonialAction(id: string) {
  await requireAdmin();
  await prisma.testimonial.delete({ where: { id } });
  safeRevalidateTag("testimonials", "homepage");
  return { success: true };
}

// ──────────────────────────────────────────
// 7. Subscribers
// ──────────────────────────────────────────

export async function deleteSubscriberAction(id: string) {
  await requireAdmin();
  await prisma.subscriber.delete({ where: { id } });
  return { success: true };
}

export async function toggleSubscriberStatusAction(id: string, subscribed: boolean) {
  await requireAdmin();
  const sub = await prisma.subscriber.update({
    where: { id },
    data: { subscribed },
  });
  return { success: true, subscriber: sub };
}

// ──────────────────────────────────────────
// 8. Resume Upload
// ──────────────────────────────────────────

export async function uploadResumeAction(formData: FormData) {
  await requireAdmin();
  const file = formData.get("file") as File | null;
  if (!file || file.size === 0) throw new Error("No file uploaded");

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const storage = getStorage();

  const uploadResult = await storage.upload(buffer, {
    folder: "documents",
    filename: file.name || "resume.pdf",
    contentType: file.type || "application/pdf",
  });

  const media = await prisma.media.create({
    data: {
      provider: storage.name,
      key: uploadResult.key,
      url: uploadResult.url,
      mimeType: uploadResult.mimeType || "application/pdf",
      size: uploadResult.size,
      alt: "Rahul Tanwar Resume",
    },
  });

  await prisma.siteSettings.upsert({
    where: { id: "singleton" },
    update: { resumeMediaId: media.id },
    create: { id: "singleton", resumeMediaId: media.id },
  });

  safeRevalidateTag("settings", "homepage");
  return { success: true, url: uploadResult.url, mediaId: media.id };
}