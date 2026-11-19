import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { headers } from "next/headers";
import { connection } from "next/server";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getPosts, getPostBySlug } from "@/lib/queries/site";
import { incrementPostView, getPostLikes } from "@/lib/views";
import { LikeButton } from "@/components/site/like-button";
import { ArticleJsonLd } from "@/components/site/json-ld";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, Calendar, Eye } from "lucide-react";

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

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-10">
      {/* Back button */}
      <div>
        <Link
          href="/blog"
          className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
          <span>Back to Articles</span>
        </Link>
      </div>

      {/* Cached Post Static Shell */}
      <PostBody slug={slug} />

      {/* Dynamic Hole: Views counter & interactive Likes streamed per request */}
      <Suspense
        fallback={
          <div className="flex items-center justify-between py-4 border-y border-slate-100 animate-pulse">
            <div className="h-4 w-20 bg-slate-200 rounded" />
            <div className="h-8 w-24 bg-slate-200 rounded-full" />
          </div>
        }
      >
        <PostStatsHole slug={slug} />
      </Suspense>

      {/* Article Footer CTA */}
      <footer className="pt-10 border-t border-slate-200 space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900">Enjoyed this article?</h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Feel free to share it with your team or connect with me to discuss further.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </footer>
    </article>
  );
}

/**
 * 1. PostBody — Cached remotely in Redis
 */
async function PostBody({ slug }: { slug: string }) {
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

  return (
    <>
      <ArticleJsonLd
        title={post.title}
        description={post.excerpt}
        publishedAt={post.publishedAt?.toISOString() || new Date().toISOString()}
        url={`https://rahultanwar.dev/blog/${post.slug}`}
      />

      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {post.tags.map(({ tag }) => (
            <Badge
              key={tag.id}
              variant="outline"
              className="bg-slate-50 text-slate-600 border-slate-200 text-xs font-normal"
            >
              #{tag.name}
            </Badge>
          ))}
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center space-x-4 text-xs text-slate-500 pt-1">
          <span className="flex items-center">
            <Clock className="mr-1.5 h-3.5 w-3.5 text-slate-400" />
            {post.readingTime}
          </span>
          <span>•</span>
          <span className="flex items-center">
            <Calendar className="mr-1.5 h-3.5 w-3.5 text-slate-400" />
            {post.publishedAt
              ? new Intl.DateTimeFormat("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                }).format(new Date(post.publishedAt))
              : "Recently published"}
          </span>
        </div>

        <p className="text-lg text-slate-600 leading-relaxed font-normal pt-2">
          {post.excerpt}
        </p>
      </header>

      {/* Main Content Render */}
      <div
        className="prose prose-slate max-w-none pt-8 border-t border-slate-100 prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-600 prose-p:leading-relaxed prose-a:text-blue-600 prose-code:bg-slate-100 prose-code:text-slate-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-pre:bg-slate-900 prose-pre:text-slate-100"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </>
  );
}

/**
 * 2. PostStatsHole — Dynamic request-time "hole" streamed via Suspense
 */
async function PostStatsHole({ slug }: { slug: string }) {
  await connection(); // Declares request-time dynamic execution

  const reqHeaders = await headers();
  const forwardedFor = reqHeaders.get("x-forwarded-for");
  const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";
  const userAgent = reqHeaders.get("user-agent") || "";
  const visitorHash = Buffer.from(`${ip}-${userAgent}`).toString("base64").slice(0, 16);

  // Increment view count in Redis with 1-hr visitor deduplication
  const { views } = await incrementPostView(slug, visitorHash);
  const { likes } = await getPostLikes(slug);

  return (
    <div className="flex items-center justify-between py-4 border-y border-slate-100">
      <div className="flex items-center space-x-2 text-xs text-slate-500">
        <Eye className="h-4 w-4 text-slate-400" />
        <span>
          {views.toLocaleString()} {views === 1 ? "view" : "views"}
        </span>
      </div>

      <LikeButton slug={slug} initialLikes={likes} />
    </div>
  );
}
