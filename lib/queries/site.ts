import { prisma } from "@/lib/prisma";
import { cacheLife, cacheTag } from "next/cache";
import { buildLivePostWhere } from "@/lib/blog-scheduling";

function applyCache(
  tags: string[],
  profile: "minutes" | "hours" | "days" | "weeks"
) {
  try {
    cacheTag(...tags);
    const timeProfiles = {
      minutes: { revalidate: 300, expire: 3600 },
      hours: { revalidate: 3600, expire: 86400 },
      days: { revalidate: 86400, expire: 604800 },
      weeks: { revalidate: 604800, expire: 2592000 },
    };
    cacheLife(timeProfiles[profile]);
  } catch {
    // Graceful fallback outside Next.js request/compile context (e.g. Vitest)
  }
}

export async function getSiteSettings() {
  "use cache";
  applyCache(["settings"], "days");

  try {
    return await prisma.siteSettings.findUnique({
      where: { id: "singleton" },
    });
  } catch (err) {
    console.warn("[getSiteSettings] DB unavailable during build:", (err as Error).message);
    return null;
  }
}

export async function getHomepageData() {
  "use cache";
  applyCache(
    [
      "homepage",
      "settings",
      "services",
      "skills",
      "projects",
      "testimonials",
      "posts",
    ],
    "hours"
  );

  try {
    const [
      settings,
      services,
      skills,
      projects,
      experiences,
      testimonials,
      recentPosts,
    ] = await Promise.all([
      prisma.siteSettings.findUnique({ where: { id: "singleton" } }),
      prisma.service.findMany({
        where: { visible: true },
        orderBy: { order: "asc" },
      }),
      prisma.skill.findMany({
        orderBy: [{ category: "asc" }, { order: "asc" }],
      }),
      prisma.project.findMany({
        where: { status: "PUBLISHED" },
        orderBy: [{ featured: "desc" }, { order: "asc" }],
        take: 6,
        include: { coverMedia: true, mobileCoverMedia: true },
      }),
      prisma.experience.findMany({
        where: { visible: true },
        orderBy: { order: "asc" },
      }),
      prisma.testimonial.findMany({
        where: { visible: true },
        orderBy: { order: "asc" },
      }),
      prisma.post.findMany({
        where: buildLivePostWhere(),
        orderBy: { publishedAt: "desc" },
        take: 3,
        include: {
          coverMedia: true,
          tags: { include: { tag: true } },
        },
      }),
    ]);

    return {
      settings,
      services,
      skills,
      projects,
      experiences,
      testimonials,
      recentPosts,
    };
  } catch (err) {
    console.warn("[getHomepageData] DB unavailable during build:", (err as Error).message);
    return {
      settings: null,
      services: [],
      skills: [],
      projects: [],
      experiences: [],
      testimonials: [],
      recentPosts: [],
    };
  }
}

function normalizeProjectCategoryFilter(category?: string): string[] | undefined {
  if (!category || category === "all" || category === "All Projects") {
    return undefined;
  }
  const key = category.toLowerCase();
  if (key === "fullstack" || key === "full-stack" || key === "full stack") {
    return ["Full-Stack", "Full Stack", "fullstack"];
  }
  if (key === "backend" || key === "backend & api") {
    return ["Backend & API", "backend", "API & Tools"];
  }
  if (key === "ai" || key === "ai & ml") {
    return ["AI & ML", "ai"];
  }
  if (key === "frontend") {
    return ["Frontend", "frontend"];
  }
  return [category];
}

export async function getProjects(category?: string) {
  "use cache";
  applyCache(["projects"], "hours");

  const categoryMatches = normalizeProjectCategoryFilter(category);

  try {
    return await prisma.project.findMany({
      where: {
        status: "PUBLISHED",
        ...(categoryMatches ? { category: { in: categoryMatches } } : {}),
      },
      orderBy: [{ featured: "desc" }, { order: "asc" }],
      include: {
        coverMedia: true,
        mobileCoverMedia: true,
        images: { include: { media: true }, orderBy: { order: "asc" } },
      },
    });
  } catch (err) {
    console.warn("[getProjects] DB unavailable during build:", (err as Error).message);
    return [];
  }
}

export async function getProjectBySlug(slug: string) {
  "use cache";
  applyCache(["projects", `project:${slug}`], "days");

  try {
    return await prisma.project.findUnique({
      where: { slug },
      include: {
        coverMedia: true,
        mobileCoverMedia: true,
        images: { include: { media: true }, orderBy: { order: "asc" } },
      },
    });
  } catch (err) {
    console.warn("[getProjectBySlug] DB unavailable during build:", (err as Error).message);
    return null;
  }
}

export async function getPosts(tagSlug?: string) {
  "use cache";
  applyCache(["posts"], "minutes");

  try {
    return await prisma.post.findMany({
      where: {
        ...buildLivePostWhere(),
        ...(tagSlug
          ? {
              tags: {
                some: {
                  tag: { slug: tagSlug },
                },
              },
            }
          : {}),
      },
      orderBy: { publishedAt: "desc" },
      include: {
        coverMedia: true,
        tags: { include: { tag: true } },
      },
    });
  } catch (err) {
    console.warn("[getPosts] DB unavailable during build:", (err as Error).message);
    return [];
  }
}

export async function getPostBySlug(slug: string) {
  "use cache";
  applyCache(["posts", `post:${slug}`], "minutes");

  try {
    return await prisma.post.findFirst({
      where: { slug, ...buildLivePostWhere() },
      include: {
        coverMedia: true,
        tags: { include: { tag: true } },
      },
    });
  } catch (err) {
    console.warn("[getPostBySlug] DB unavailable during build:", (err as Error).message);
    return null;
  }
}

export async function getServicesData() {
  "use cache";
  applyCache(["services"], "days");

  try {
    return await prisma.service.findMany({
      where: { visible: true },
      orderBy: { order: "asc" },
    });
  } catch (err) {
    console.warn("[getServicesData] DB unavailable during build:", (err as Error).message);
    return [];
  }
}

export async function getAboutData() {
  "use cache";
  applyCache(["experiences", "skills", "testimonials"], "days");

  try {
    const [experiences, skills, testimonials] = await Promise.all([
      prisma.experience.findMany({
        where: { visible: true },
        orderBy: { order: "asc" },
      }),
      prisma.skill.findMany({
        orderBy: [{ category: "asc" }, { order: "asc" }],
      }),
      prisma.testimonial.findMany({
        where: { visible: true },
        orderBy: { order: "asc" },
      }),
    ]);

    return { experiences, skills, testimonials };
  } catch (err) {
    console.warn("[getAboutData] DB unavailable during build:", (err as Error).message);
    return { experiences: [], skills: [], testimonials: [] };
  }
}

export async function getAllTags() {
  "use cache";
  applyCache(["tags", "posts"], "minutes");

  try {
    return await prisma.tag.findMany({
      include: {
        _count: {
          select: {
            posts: {
              where: {
                post: buildLivePostWhere(),
              },
            },
          },
        },
      },
    });
  } catch (err) {
    console.warn("[getAllTags] DB unavailable during build:", (err as Error).message);
    return [];
  }
}

export async function getUnreadInquiriesCount() {
  "use cache";
  applyCache(["inquiries"], "hours");

  try {
    return await prisma.inquiry.count({
      where: { status: "NEW" },
    });
  } catch {
    return 0;
  }
}
