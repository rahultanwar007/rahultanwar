import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { connection } from "next/server";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getPosts, getPostBySlug } from "@/lib/queries/site";
import { incrementPostView, getPostLikes } from "@/lib/views";
import { LikeButton } from "@/components/site/like-button";
import { ArticleJsonLd } from "@/components/site/json-ld";
import {
  JsonLdInspector,
  ShareArticleButton,
} from "@/components/site/json-ld-inspector";
import { ReadingProgress } from "@/components/site/reading-progress";
import { ArticleContent } from "@/components/site/article-content";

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

  if (!post) return { title: "Post Not Found" };

  return {
    title: `${post.seoTitle || post.title} | Rahul Tanwar`,
    description: post.seoDescription || post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt?.toISOString(),
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tnwr.in";

  return (
    <>
      <ReadingProgress />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-6 md:py-12 space-y-5">
        <Link
          href="/blog"
          className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-white mb-2 transition"
        >
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 12H5m7-7l-7 7 7 7"
            />
          </svg>
          <span>Back to Engineering Blog</span>
        </Link>

        <PostHeader slug={slug} baseUrl={baseUrl} />

        {/* Dynamic Hole: Request-Time Stats Bar (Deduplicated Views + Optimistic Heart Like) */}
        <Suspense
          fallback={
            <div className="px-4 py-2.5 rounded-2xl bento-card flex items-center justify-between animate-pulse">
              <div className="h-4 w-32 bg-zinc-200 dark:bg-white/10 rounded" />
              <div className="h-7 w-16 bg-zinc-200 dark:bg-white/10 rounded-full" />
            </div>
          }
        >
          <PostStatsHole slug={slug} />
        </Suspense>

        <PostBodyContent slug={slug} />

        {/* Cache Tag & Share Bar */}
        <div className="pt-4 border-t border-zinc-200/70 dark:border-white/[0.07] flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <span>Cached via tag: post:{slug}</span>
          <ShareArticleButton url={`${baseUrl}/blog/${slug}`} />
        </div>
      </article>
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
  cacheLife("weeks");

  let post = null;
  try {
    post = await prisma.post.findUnique({
      where: { slug, status: "PUBLISHED" },
      include: {
        tags: { include: { tag: true } },
      },
    });
  } catch {
    // DB connection offline during build
  }

  if (!post) {
    notFound();
  }

  const formattedDate = post.publishedAt
    ? new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }).format(new Date(post.publishedAt))
    : "Recently published";

  const publishedIso =
    post.publishedAt?.toISOString() || "2026-01-01T00:00:00.000Z";

  return (
    <>
      <ArticleJsonLd
        title={post.title}
        description={post.excerpt}
        publishedAt={publishedIso}
        url={`${baseUrl}/blog/${post.slug}`}
      />

      <header className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map(({ tag }) => (
              <span
                key={tag.id}
                className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 font-mono text-[10.5px]"
              >
                #{tag.name}
              </span>
            ))}
          </div>

          <JsonLdInspector
            type="BlogPosting"
            schema={{
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: post.title,
              datePublished: publishedIso,
              author: "Rahul Tanwar",
            }}
          />
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-snug">
          {post.title}
        </h1>

        <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
          <span>{formattedDate}</span>
          <span>·</span>
          <span>{post.readingTime || "4 min read"}</span>
        </div>
      </header>
    </>
  );
}

async function PostBodyContent({ slug }: { slug: string }) {
  "use cache: remote";
  cacheTag("posts", `post:${slug}`);
  cacheLife("weeks");

  let post = null;
  try {
    post = await prisma.post.findUnique({
      where: { slug, status: "PUBLISHED" },
      select: { excerpt: true, contentHtml: true },
    });
  } catch {
    // DB offline
  }

  if (!post) return null;

  return (
    <div className="space-y-4">
      <p className="text-[13.5px] sm:text-[15px] font-medium text-zinc-900 dark:text-white leading-relaxed">
        {post.excerpt}
      </p>
      <ArticleContent html={post.contentHtml} />
    </div>
  );
}

async function PostStatsHole({ slug }: { slug: string }) {
  await connection();

  const reqHeaders = await headers();
  const forwardedFor = reqHeaders.get("x-forwarded-for");
  const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";
  const userAgent = reqHeaders.get("user-agent") || "";
  const visitorHash = Buffer.from(`${ip}-${userAgent}`)
    .toString("base64")
    .slice(0, 16);

  const { views } = await incrementPostView(slug, visitorHash);
  const { likes } = await getPostLikes(slug);

  return (
    <div className="px-3.5 py-2.5 rounded-2xl bento-card flex items-center justify-between">
      <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        <span className="font-mono font-semibold">
          {views.toLocaleString()}
        </span>
        <span className="text-[11px] text-zinc-400">deduplicated views</span>
      </div>

      <LikeButton slug={slug} initialLikes={likes} />
    </div>
  );
}
