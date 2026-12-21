import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { headers, cookies } from "next/headers";
import { connection } from "next/server";
import { cacheLife, cacheTag } from "next/cache";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getPosts, getPostBySlug } from "@/lib/queries/site";
import { incrementPostView, getPostLikes } from "@/lib/views";
import { hashIp, resolveClientIp } from "@/lib/request-ip";
import { VISITOR_COOKIE } from "@/lib/visitor";
import { verifyDraftPreviewToken } from "@/lib/signed-tokens";
import { buildLivePostWhere, isPostScheduled } from "@/lib/blog-scheduling";
import { BRAND_NAME, OWNER_NAME, SITE_URL } from "@/lib/brand";
import {
  formatPublicPost,
  getBlogPostWhatsAppMessage,
  isUnoptimizedBlogImageSrc,
} from "@/lib/content/blog";
import { LikeButton } from "@/components/site/like-button";
import { ArticleJsonLd } from "@/components/site/json-ld";
import { ShareArticleButton } from "@/components/site/json-ld-inspector";
import { ReadingProgress } from "@/components/site/reading-progress";
import { ArticleContent } from "@/components/site/article-content";
import { CtaStrip } from "@/components/site/cta-strip";
import { ThemedCoverImage } from "@/components/site/split-section";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export async function generateStaticParams() {
  try {
    const posts = await getPosts();
    if (posts.length > 0) {
      return posts.map((p) => ({ slug: p.slug }));
    }
  } catch {
    // DB connection offline during build
  }
  return [{ slug: "building-production-ready-web-applications-with-nextjs" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  const display = formatPublicPost(post);

  return {
    title: `${display.seoTitle} | ${BRAND_NAME}`,
    description: display.seoDescription,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: display.title,
      description: display.leadExcerpt,
      url: `/blog/${post.slug}`,
      siteName: BRAND_NAME,
      locale: "en_US",
      type: "article",
      publishedTime: post.publishedAt?.toISOString(),
      ...(post.coverMedia?.url
        ? {
            images: [
              {
                url: post.coverMedia.url,
                alt: display.imageAlt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: display.title,
      description: display.leadExcerpt,
      ...(post.coverMedia?.url ? { images: [post.coverMedia.url] } : {}),
    },
  };
}

export default async function BlogPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { slug } = await params;
  const baseUrl = SITE_URL;

  return (
    <>
      <ReadingProgress />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 md:py-12 space-y-6">
        <Link
          href="/blog"
          className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All guides &amp; articles</span>
        </Link>

        <Suspense
          fallback={
            <div className="space-y-4 animate-pulse">
              <div className="h-8 w-3/4 bg-muted rounded-xl" />
              <div className="h-5 w-full bg-muted rounded-xl" />
              <div className="aspect-[16/10] w-full bg-muted rounded-2xl" />
            </div>
          }
        >
          <BlogPostRouteContent
            slug={slug}
            baseUrl={baseUrl}
            searchParams={searchParams}
          />
        </Suspense>

        {/* Author & Share Bar */}
        <div className="pt-5 border-t border-border flex items-center justify-between gap-3 text-sm text-muted-foreground">
          <span>
            Written by{" "}
            <strong className="font-semibold text-foreground">
              {OWNER_NAME}
            </strong>
          </span>
          <ShareArticleButton url={`${baseUrl}/blog/${slug}`} />
        </div>
      </article>

      {/* Closing WhatsApp CTA */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <CtaStrip
            eyebrow="Need Help With Your Website?"
            title="Want a website that brings you customers?"
            description="Send a quick message on WhatsApp and tell us about your business."
            whatsappMessage={getBlogPostWhatsAppMessage(slug)}
            primaryLabel="Chat on WhatsApp"
            showSecondaryCta
            secondaryLabel="See our work"
            secondaryHref="/projects"
            variant="dark"
          />
        </div>
      </section>
    </>
  );
}

async function BlogPostRouteContent({
  slug,
  baseUrl,
  searchParams,
}: {
  slug: string;
  baseUrl: string;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { preview } = await searchParams;

  if (preview && verifyDraftPreviewToken(preview, slug)) {
    return <DraftPreviewArticle slug={slug} baseUrl={baseUrl} />;
  }

  return (
    <>
      <PostHeader slug={slug} baseUrl={baseUrl} />

      {/* Dynamic Hole: Request-Time Stats Bar (Views + Like Button) */}
      <Suspense
        fallback={
          <div className="px-4 py-2.5 rounded-2xl bento-card flex items-center justify-between animate-pulse">
            <div className="h-4 w-32 bg-muted rounded" />
            <div className="h-7 w-16 bg-muted rounded-full" />
          </div>
        }
      >
        <PostStatsHole slug={slug} />
      </Suspense>

      <PostBodyContent slug={slug} />
    </>
  );
}

async function DraftPreviewArticle({
  slug,
  baseUrl,
}: {
  slug: string;
  baseUrl: string;
}) {
  await connection();

  let post = null;
  try {
    post = await prisma.post.findUnique({
      where: { slug },
      include: {
        coverMedia: true,
        tags: { include: { tag: true } },
      },
    });
  } catch {
    // DB offline
  }

  if (!post) {
    notFound();
  }

  const display = formatPublicPost(post);
  const scheduled = isPostScheduled(post);
  const formattedDate = post.publishedAt
    ? new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date(post.publishedAt))
    : "Unscheduled";

  return (
    <>
      <div
        role="status"
        className="rounded-2xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:text-amber-200"
      >
        <span className="font-semibold">
          {scheduled
            ? "Scheduled post preview"
            : post.status === "DRAFT"
              ? "Draft preview"
              : "Article preview"}
        </span>{" "}
        —{" "}
        {scheduled
          ? `Scheduled to go live on ${formattedDate}.`
          : post.status === "DRAFT"
            ? "This article is currently a draft and is hidden from public visitors."
            : `Preview link for ${baseUrl}/blog/${post.slug}.`}
      </div>

      <header className="space-y-4">
        {display.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {display.tags.map((tag) => (
              <Badge
                key={tag.slug}
                variant="secondary"
                className="h-auto px-3 py-0.5 rounded-full bg-primary/10 text-primary text-sm font-medium"
              >
                {tag.label}
              </Badge>
            ))}
          </div>
        )}

        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
          {display.title}
        </h1>

        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          {display.leadExcerpt}
        </p>

        <div className="flex flex-wrap items-center gap-2 font-mono text-sm text-muted-foreground">
          <span>{formattedDate}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime || "3 min read"}</span>
          <span aria-hidden="true">·</span>
          <span>By {OWNER_NAME}</span>
        </div>

        <div className="rounded-2xl bento-card overflow-hidden p-2 sm:p-3">
          <div className="rounded-xl overflow-hidden border border-border/60 bg-secondary/30 aspect-[16/10]">
            <ThemedCoverImage
              src={display.imageSrc}
              alt={display.imageAlt}
              width={display.hasCoverPhoto ? 1200 : 800}
              height={display.hasCoverPhoto ? 630 : 600}
              sizes="(max-width: 768px) 100vw, 768px"
              preload
              unoptimized={isUnoptimizedBlogImageSrc(display.imageSrc)}
              className="w-full h-full object-cover block"
            />
          </div>
        </div>
      </header>

      <ArticleContent html={display.contentHtml} />
    </>
  );
}

async function PostHeader({
  slug,
  baseUrl,
}: {
  slug: string;
  baseUrl: string;
}) {
  "use cache: remote";
  cacheTag("posts", `post:${slug}`);
  cacheLife({ revalidate: 300, expire: 86400 });

  let post = null;
  try {
    post = await prisma.post.findFirst({
      where: { slug, ...buildLivePostWhere() },
      include: {
        coverMedia: true,
        tags: { include: { tag: true } },
      },
    });
  } catch {
    // DB connection offline during build
  }

  if (!post) {
    notFound();
  }

  const display = formatPublicPost(post);

  const formattedDate = post.publishedAt
    ? new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(new Date(post.publishedAt))
    : "Recently published";

  const publishedIso =
    post.publishedAt?.toISOString() || "2026-01-01T00:00:00.000Z";

  const jsonLdImage = display.imageSrc.startsWith("http")
    ? display.imageSrc
    : `${baseUrl}${display.imageSrc}`;

  return (
    <>
      <ArticleJsonLd
        title={display.title}
        description={display.leadExcerpt}
        publishedAt={publishedIso}
        url={`${baseUrl}/blog/${post.slug}`}
        imageUrl={jsonLdImage}
      />

      <header className="space-y-4">
        {display.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {display.tags.map((tag) => (
              <Badge
                key={tag.slug}
                variant="secondary"
                className="h-auto px-3 py-0.5 rounded-full bg-primary/10 text-primary text-sm font-medium"
              >
                {tag.label}
              </Badge>
            ))}
          </div>
        )}

        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
          {display.title}
        </h1>

        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          {display.leadExcerpt}
        </p>

        <div className="flex flex-wrap items-center gap-2 font-mono text-sm text-muted-foreground">
          <span>{formattedDate}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime || "3 min read"}</span>
          <span aria-hidden="true">·</span>
          <span>By {OWNER_NAME}</span>
        </div>

        <div className="rounded-2xl bento-card overflow-hidden p-2 sm:p-3">
          <div className="rounded-xl overflow-hidden border border-border/60 bg-secondary/30 aspect-[16/10]">
            <ThemedCoverImage
              src={display.imageSrc}
              alt={display.imageAlt}
              width={display.hasCoverPhoto ? 1200 : 800}
              height={display.hasCoverPhoto ? 630 : 600}
              sizes="(max-width: 768px) 100vw, 768px"
              preload
              unoptimized={isUnoptimizedBlogImageSrc(display.imageSrc)}
              className="w-full h-full object-cover block"
            />
          </div>
        </div>
      </header>
    </>
  );
}

async function PostBodyContent({ slug }: { slug: string }) {
  "use cache: remote";
  cacheTag("posts", `post:${slug}`);
  cacheLife({ revalidate: 300, expire: 86400 });

  let post = null;
  try {
    post = await prisma.post.findFirst({
      where: { slug, ...buildLivePostWhere() },
      select: {
        slug: true,
        title: true,
        excerpt: true,
        contentHtml: true,
      },
    });
  } catch {
    // DB offline
  }

  if (!post) return null;

  const display = formatPublicPost(post);

  return <ArticleContent html={display.contentHtml} />;
}

async function PostStatsHole({ slug }: { slug: string }) {
  await connection();

  const reqHeaders = await headers();
  const ip = resolveClientIp(reqHeaders);
  const userAgent = reqHeaders.get("user-agent") || "";
  // Daily-scoped one-way hash: dedupes views without storing IPs.
  const day = new Date().toISOString().slice(0, 10);
  const visitorHash = hashIp(`${ip}|${userAgent}`, `view:${day}`).slice(0, 32);
  const visitorId = (await cookies()).get(VISITOR_COOKIE)?.value;

  const { views } = await incrementPostView(slug, visitorHash);
  const { likes, liked } = await getPostLikes(slug, visitorId);

  return (
    <Card className="gap-0 ring-0 px-4 py-2.5 rounded-2xl bento-card flex flex-row items-center justify-between">
      <div className="flex items-center gap-2 text-sm text-foreground/80">
        <span className="w-2 h-2 rounded-full bg-primary" aria-hidden="true" />
        <span className="font-mono font-semibold">
          {views.toLocaleString()}
        </span>
        <span className="text-sm text-muted-foreground">views</span>
      </div>

      <LikeButton slug={slug} initialLikes={likes} initialLiked={liked} />
    </Card>
  );
}
