"use server";

import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { requireAdmin } from "@/lib/dal";
import { getStorage } from "@/lib/storage";
import { recaptureProjectScreenshots } from "@/lib/screenshot-sync";
import { sanitizeRichHtml } from "@/lib/sanitize-html";
import { validateUploadBuffer } from "@/lib/upload-validation";
import { env, SITE_EMAIL } from "@/lib/env";
import { SITE_URL } from "@/lib/brand";
import { createDraftPreviewToken } from "@/lib/signed-tokens";
import { parseDateTimeLocalInput } from "@/lib/blog-scheduling";
import { sendNewsletterCampaign } from "@/lib/newsletter-send";
import { recordAuditLog } from "@/lib/audit-log";
import { runContentBackup } from "@/lib/content-backup";
import {
  ALL_INQUIRY_STATUSES,
  type InquiryStatusValue,
  type ReplyTemplate,
  replyTemplatesArraySchema,
} from "@/lib/leads";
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
  const admin = await requireAdmin();

  const validated = projectSchema.parse(data);
  const slug = validated.slug && validated.slug.trim() !== ""
    ? makeSlug(validated.slug)
    : makeSlug(validated.title);

  const project = await prisma.project.create({
    data: {
      title: validated.title,
      slug,
      summary: validated.summary,
      content: validated.content ? sanitizeRichHtml(validated.content) : "",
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

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "project.create",
    entityType: "Project",
    entityId: project.id,
    summary: `Created project "${project.title}"`,
    metadata: { slug: project.slug, status: project.status },
  });

  safeRevalidateTag("projects", "homepage");
  return { success: true, project };
}

export async function updateProjectAction(id: string, data: Partial<ProjectInput>) {
  const admin = await requireAdmin();

  const current = await prisma.project.findUnique({ where: { id } });
  if (!current) throw new Error("Project not found");

  const slug = data.slug ? makeSlug(data.slug) : current.slug;
  const sanitizedContent =
    data.content !== undefined
      ? data.content
        ? sanitizeRichHtml(data.content)
        : ""
      : undefined;

  const project = await prisma.project.update({
    where: { id },
    data: {
      ...data,
      content: sanitizedContent,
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

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "project.update",
    entityType: "Project",
    entityId: project.id,
    summary: `Updated project "${project.title}"`,
    metadata: { slug: project.slug, status: project.status },
  });

  safeRevalidateTag("projects", `project:${project.slug}`, "homepage");
  return { success: true, project };
}

export async function captureProjectScreenshotsAction(id: string) {
  const admin = await requireAdmin();
  const project = await recaptureProjectScreenshots(id);
  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "project.screenshot_capture",
    entityType: "Project",
    entityId: project.id,
    summary: `Captured screenshots for "${project.title}"`,
    metadata: { slug: project.slug },
  });
  return { success: true, project };
}

export async function deleteProjectAction(id: string) {
  const admin = await requireAdmin();

  const project = await prisma.project.delete({
    where: { id },
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "project.delete",
    entityType: "Project",
    entityId: project.id,
    summary: `Deleted project "${project.title}"`,
    metadata: { slug: project.slug },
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
  publishedAt: z.string().nullable().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  coverMediaId: z.string().optional(),
});

export type PostInput = z.input<typeof postSchema>;

export async function createPostAction(data: PostInput) {
  const admin = await requireAdmin();

  const validated = postSchema.parse(data);
  const slug = validated.slug && validated.slug.trim() !== ""
    ? makeSlug(validated.slug)
    : makeSlug(validated.title);

  const cleanContentHtml = sanitizeRichHtml(validated.contentHtml);
  const stats = readingTime(cleanContentHtml);
  const parsedPublishedAt = parseDateTimeLocalInput(validated.publishedAt);
  const publishedAt =
    parsedPublishedAt ?? (validated.status === "PUBLISHED" ? new Date() : null);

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
      contentHtml: cleanContentHtml,
      contentJson: validated.contentJson ? (validated.contentJson as Prisma.InputJsonValue) : Prisma.JsonNull,
      readingTime: stats.text,
      status: validated.status,
      seoTitle: validated.seoTitle || null,
      seoDescription: validated.seoDescription || null,
      coverMediaId: validated.coverMediaId || null,
      publishedAt,
      tags: {
        create: tagConnects,
      },
    },
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "post.create",
    entityType: "Post",
    entityId: post.id,
    summary: `Created post "${post.title}"`,
    metadata: { slug: post.slug, status: post.status },
  });

  safeRevalidateTag("posts", "tags", "homepage");
  return { success: true, post };
}

export async function updatePostAction(id: string, data: Partial<PostInput>) {
  const admin = await requireAdmin();

  const current = await prisma.post.findUnique({
    where: { id },
    include: { tags: true },
  });
  if (!current) throw new Error("Post not found");

  const slug = data.slug ? makeSlug(data.slug) : current.slug;
  const cleanContentHtml =
    data.contentHtml !== undefined
      ? sanitizeRichHtml(data.contentHtml)
      : undefined;
  const stats = cleanContentHtml ? readingTime(cleanContentHtml) : null;

  let publishedAtUpdate: Date | null | undefined = undefined;
  if (data.publishedAt !== undefined) {
    publishedAtUpdate = parseDateTimeLocalInput(data.publishedAt);
  } else if (data.status === "PUBLISHED" && !current.publishedAt) {
    publishedAtUpdate = new Date();
  }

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
      contentHtml: cleanContentHtml,
      contentJson: data.contentJson !== undefined
        ? (data.contentJson ? (data.contentJson as Prisma.InputJsonValue) : Prisma.JsonNull)
        : undefined,
      status: data.status,
      publishedAt: publishedAtUpdate,
      readingTime: stats ? stats.text : current.readingTime,
      seoTitle: data.seoTitle,
      seoDescription: data.seoDescription,
      coverMediaId: data.coverMediaId,
    },
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "post.update",
    entityType: "Post",
    entityId: post.id,
    summary: `Updated post "${post.title}"`,
    metadata: { slug: post.slug, status: post.status },
  });

  safeRevalidateTag("posts", `post:${post.slug}`, "tags", "homepage");
  return { success: true, post };
}

export async function createPostPreviewLinkAction(postId: string) {
  const admin = await requireAdmin();

  const validatedId = z.string().trim().min(1).parse(postId);
  const post = await prisma.post.findUnique({
    where: { id: validatedId },
    select: { slug: true },
  });
  if (!post) {
    throw new Error("Post not found");
  }

  const token = createDraftPreviewToken(post.slug);
  const path = `/blog/${post.slug}?preview=${encodeURIComponent(token)}`;
  const url = `${SITE_URL.replace(/\/$/, "")}${path}`;

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "post.preview_link",
    entityType: "Post",
    entityId: validatedId,
    summary: `Generated draft preview link for "${post.slug}"`,
    metadata: { slug: post.slug },
  });

  return {
    success: true,
    url,
    path,
    expiresInDays: 7,
  };
}

export async function deletePostAction(id: string) {
  const admin = await requireAdmin();

  const post = await prisma.post.delete({
    where: { id },
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "post.delete",
    entityType: "Post",
    entityId: post.id,
    summary: `Deleted post "${post.title}"`,
    metadata: { slug: post.slug },
  });

  safeRevalidateTag("posts", `post:${post.slug}`, "tags", "homepage");
  return { success: true };
}

// ──────────────────────────────────────────
// 3. Media
// ──────────────────────────────────────────

export async function uploadMediaAction(formData: FormData) {
  const admin = await requireAdmin();

  const file = formData.get("file") as File | null;
  const alt = (formData.get("alt") as string) || "";
  const folder = (formData.get("folder") as string) || "portfolio";

  if (!file || file.size === 0) {
    throw new Error("No file uploaded");
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const check = validateUploadBuffer(buffer, file.type);
  if (!check.ok) {
    throw new Error(check.error);
  }
  const storage = getStorage();

  const uploadResult = await storage.upload(buffer, {
    folder,
    filename: file.name,
    contentType: check.mimeType,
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

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "media.upload",
    entityType: "Media",
    entityId: media.id,
    summary: `Uploaded media "${file.name || media.key}"`,
    metadata: { mimeType: media.mimeType, size: media.size, provider: media.provider },
  });

  return { success: true, media };
}

export async function deleteMediaAction(id: string) {
  const admin = await requireAdmin();

  const media = await prisma.media.findUnique({ where: { id } });
  if (!media) throw new Error("Media not found");

  const storage = getStorage();
  try {
    await storage.delete(media.key);
  } catch (err) {
    console.warn("[admin] Error deleting file from storage:", err);
  }

  await prisma.media.delete({ where: { id } });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "media.delete",
    entityType: "Media",
    entityId: id,
    summary: `Deleted media "${media.key}"`,
  });

  return { success: true };
}

// ──────────────────────────────────────────
// 4. Inquiries
// ──────────────────────────────────────────

export async function updateInquiryStatusAction(
  id: string,
  status: InquiryStatusValue
) {
  const admin = await requireAdmin();

  const validatedId = z.string().trim().min(1).parse(id);
  const validatedStatus = z.enum(ALL_INQUIRY_STATUSES).parse(status);

  const inquiry = await prisma.inquiry.update({
    where: { id: validatedId },
    data: { status: validatedStatus },
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "inquiry.status_update",
    entityType: "Inquiry",
    entityId: inquiry.id,
    summary: `Moved inquiry from "${inquiry.name}" to ${validatedStatus}`,
    metadata: { status: validatedStatus },
  });

  safeRevalidateTag("inquiries");
  return { success: true, inquiry };
}

const promoteWarmLeadSchema = z.object({
  source: z.enum(["health_check", "configurator"]),
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().max(200).optional(),
  projectType: z.string().trim().min(1).max(120),
  message: z.string().trim().min(1).max(2000),
});

export type PromoteWarmLeadInput = z.infer<typeof promoteWarmLeadSchema>;

export async function promoteWarmLeadToInquiryAction(
  input: PromoteWarmLeadInput
) {
  const admin = await requireAdmin();

  const validated = promoteWarmLeadSchema.parse(input);

  const inquiry = await prisma.inquiry.create({
    data: {
      name: validated.name,
      email: validated.email || "lead@whatsapp.local",
      projectType: validated.projectType,
      message: validated.message,
      status: "NEW",
    },
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "inquiry.promote_lead",
    entityType: "Inquiry",
    entityId: inquiry.id,
    summary: `Promoted ${validated.source} lead "${validated.name}" to pipeline`,
    metadata: { source: validated.source },
  });

  safeRevalidateTag("inquiries");
  return { success: true, inquiry };
}

export async function saveReplyTemplatesAction(templates: ReplyTemplate[]) {
  const admin = await requireAdmin();

  const validated = replyTemplatesArraySchema.parse(templates);

  await prisma.siteSettings.upsert({
    where: { id: "singleton" },
    update: {
      replyTemplates: validated as unknown as Prisma.InputJsonValue,
    },
    create: {
      id: "singleton",
      replyTemplates: validated as unknown as Prisma.InputJsonValue,
    },
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "settings.reply_templates_update",
    entityType: "Settings",
    entityId: "singleton",
    summary: `Updated ${validated.length} WhatsApp reply templates`,
    metadata: { count: validated.length },
  });

  safeRevalidateTag("settings");
  return { success: true, templates: validated };
}

export async function deleteInquiryAction(id: string) {
  const admin = await requireAdmin();

  await prisma.inquiry.delete({ where: { id } });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "inquiry.delete",
    entityType: "Inquiry",
    entityId: id,
    summary: "Deleted inquiry",
  });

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
  const admin = await requireAdmin();

  const settings = await prisma.siteSettings.upsert({
    where: { id: "singleton" },
    update: data,
    create: {
      id: "singleton",
      ...data,
    },
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "settings.update",
    entityType: "Settings",
    entityId: "singleton",
    summary: "Updated site settings",
    metadata: { fields: Object.keys(data) },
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
  const admin = await requireAdmin();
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

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "service.create",
    entityType: "Content",
    entityId: service.id,
    summary: `Created service "${service.title}"`,
  });

  safeRevalidateTag("services", "homepage");
  return { success: true, service };
}

export async function updateServiceAction(id: string, data: Partial<ServiceInput>) {
  const admin = await requireAdmin();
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

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "service.update",
    entityType: "Content",
    entityId: service.id,
    summary: `Updated service "${service.title}"`,
  });

  safeRevalidateTag("services", "homepage");
  return { success: true, service };
}

export async function deleteServiceAction(id: string) {
  const admin = await requireAdmin();
  await prisma.service.delete({ where: { id } });
  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "service.delete",
    entityType: "Content",
    entityId: id,
    summary: "Deleted service",
  });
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
  const admin = await requireAdmin();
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

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "skill.create",
    entityType: "Content",
    entityId: skill.id,
    summary: `Created skill "${skill.name}"`,
  });

  safeRevalidateTag("skills", "homepage");
  return { success: true, skill };
}

export async function updateSkillAction(id: string, data: Partial<SkillInput>) {
  const admin = await requireAdmin();
  const skill = await prisma.skill.update({
    where: { id },
    data,
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "skill.update",
    entityType: "Content",
    entityId: skill.id,
    summary: `Updated skill "${skill.name}"`,
  });

  safeRevalidateTag("skills", "homepage");
  return { success: true, skill };
}

export async function deleteSkillAction(id: string) {
  const admin = await requireAdmin();
  await prisma.skill.delete({ where: { id } });
  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "skill.delete",
    entityType: "Content",
    entityId: id,
    summary: "Deleted skill",
  });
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
  const admin = await requireAdmin();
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

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "experience.create",
    entityType: "Content",
    entityId: exp.id,
    summary: `Created experience "${exp.role} at ${exp.company}"`,
  });

  safeRevalidateTag("experience", "homepage");
  return { success: true, experience: exp };
}

export async function updateExperienceAction(id: string, data: Partial<ExperienceInput>) {
  const admin = await requireAdmin();
  const exp = await prisma.experience.update({
    where: { id },
    data,
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "experience.update",
    entityType: "Content",
    entityId: exp.id,
    summary: `Updated experience "${exp.role} at ${exp.company}"`,
  });

  safeRevalidateTag("experience", "homepage");
  return { success: true, experience: exp };
}

export async function deleteExperienceAction(id: string) {
  const admin = await requireAdmin();
  await prisma.experience.delete({ where: { id } });
  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "experience.delete",
    entityType: "Content",
    entityId: id,
    summary: "Deleted experience",
  });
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
  const admin = await requireAdmin();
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

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "testimonial.create",
    entityType: "Content",
    entityId: testimonial.id,
    summary: `Created testimonial from "${testimonial.clientName}"`,
  });

  safeRevalidateTag("testimonials", "homepage");
  return { success: true, testimonial };
}

export async function updateTestimonialAction(id: string, data: Partial<TestimonialInput>) {
  const admin = await requireAdmin();
  const testimonial = await prisma.testimonial.update({
    where: { id },
    data,
  });

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "testimonial.update",
    entityType: "Content",
    entityId: testimonial.id,
    summary: `Updated testimonial from "${testimonial.clientName}"`,
  });

  safeRevalidateTag("testimonials", "homepage");
  return { success: true, testimonial };
}

export async function deleteTestimonialAction(id: string) {
  const admin = await requireAdmin();
  await prisma.testimonial.delete({ where: { id } });
  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "testimonial.delete",
    entityType: "Content",
    entityId: id,
    summary: "Deleted testimonial",
  });
  safeRevalidateTag("testimonials", "homepage");
  return { success: true };
}

// ──────────────────────────────────────────
// 7. Subscribers
// ──────────────────────────────────────────

export async function deleteSubscriberAction(id: string) {
  const admin = await requireAdmin();
  await prisma.subscriber.delete({ where: { id } });
  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "subscriber.delete",
    entityType: "Subscriber",
    entityId: id,
    summary: "Deleted subscriber",
  });
  return { success: true };
}

export async function toggleSubscriberStatusAction(id: string, subscribed: boolean) {
  const admin = await requireAdmin();
  const sub = await prisma.subscriber.update({
    where: { id },
    data: { subscribed },
  });
  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "subscriber.toggle_status",
    entityType: "Subscriber",
    entityId: sub.id,
    summary: `${subscribed ? "Resubscribed" : "Unsubscribed"} ${sub.email}`,
  });
  return { success: true, subscriber: sub };
}

const sendNewsletterSchema = z.object({
  subject: z.string().trim().min(2, "Subject is required").max(200),
  headline: z.string().trim().min(2, "Headline is required").max(200),
  body: z.string().trim().min(10, "Message body is required").max(10000),
  ctaLabel: z.string().trim().max(80).optional(),
  ctaUrl: z.string().trim().url("Please enter a valid URL").optional().or(z.literal("")),
  mode: z.enum(["all", "test"]),
});

export type SendNewsletterInput = z.infer<typeof sendNewsletterSchema>;

export async function sendNewsletterAction(input: SendNewsletterInput) {
  const admin = await requireAdmin();

  const parsed = sendNewsletterSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false as const,
      error: parsed.error.issues[0]?.message || "Invalid newsletter payload.",
    };
  }

  const resendKey = env.RESEND_API_KEY || process.env.RESEND_API_KEY;
  if (!resendKey) {
    return {
      ok: false as const,
      error: "Newsletter sending is not configured (RESEND_API_KEY is missing).",
    };
  }

  const { subject, headline, body, ctaLabel, ctaUrl, mode } = parsed.data;
  const recipients =
    mode === "test"
      ? [{ email: SITE_EMAIL }]
      : await prisma.subscriber.findMany({
          where: { subscribed: true },
          select: { email: true },
        });

  const result = await sendNewsletterCampaign({
    resendApiKey: resendKey,
    subject,
    headline,
    body,
    ctaLabel: ctaLabel || undefined,
    ctaUrl: ctaUrl || undefined,
    recipients,
  });

  if (result.ok) {
    await recordAuditLog({
      actorId: admin.id,
      actorEmail: admin.email,
      action: "newsletter.send",
      entityType: "Subscriber",
      summary: `Sent ${mode} newsletter "${subject}" to ${result.sentCount} recipient(s)`,
      metadata: { mode, sentCount: result.sentCount, batchCount: result.batchCount },
    });
  }

  return result;
}

// ──────────────────────────────────────────
// 8. Resume Upload
// ──────────────────────────────────────────

export async function uploadResumeAction(formData: FormData) {
  const admin = await requireAdmin();
  const file = formData.get("file") as File | null;
  if (!file || file.size === 0) throw new Error("No file uploaded");

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const check = validateUploadBuffer(buffer, file.type, { pdfOnly: true });
  if (!check.ok) {
    throw new Error(check.error);
  }
  const storage = getStorage();

  const uploadResult = await storage.upload(buffer, {
    folder: "documents",
    filename: file.name || "resume.pdf",
    contentType: check.mimeType,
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

  await recordAuditLog({
    actorId: admin.id,
    actorEmail: admin.email,
    action: "settings.resume_upload",
    entityType: "Settings",
    entityId: media.id,
    summary: `Uploaded resume "${file.name || "resume.pdf"}"`,
    metadata: { size: media.size, provider: media.provider },
  });

  safeRevalidateTag("settings", "homepage");
  return { success: true, url: uploadResult.url, mediaId: media.id };
}

// ──────────────────────────────────────────
// 9. Content Backups
// ──────────────────────────────────────────

export async function triggerContentBackupAction() {
  const admin = await requireAdmin();

  try {
    const result = await runContentBackup({
      trigger: "manual",
      actor: { id: admin.id, email: admin.email },
    });
    return {
      ok: true as const,
      record: result.record,
      prunedCount: result.prunedCount,
    };
  } catch (err) {
    console.error("[admin] Manual backup failed:", err);
    return {
      ok: false as const,
      error: err instanceof Error ? err.message : "Failed to create backup",
    };
  }
}