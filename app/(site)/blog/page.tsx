import { Suspense } from "react";
import Link from "next/link";
import { getPosts, getAllTags } from "@/lib/queries/site";
import { Badge } from "@/components/ui/badge";
import { Clock, Calendar, ChevronRight } from "lucide-react";

export const metadata = {
  title: "Blog & Engineering Notes | Rahul Tanwar",
  description:
    "Practical guides and technical notes on full-stack development, Next.js 16, TypeScript, database architecture, and building production applications.",
};

export default function BlogPage({
  searchParams,
}: {
  searchParams?: Promise<{ tag?: string }>;
}) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12">
      <Suspense
        fallback={
          <div className="space-y-8 animate-pulse">
            <div className="h-10 w-64 bg-slate-200 rounded" />
            <div className="space-y-4">
              <div className="h-24 bg-slate-100 rounded-xl" />
              <div className="h-24 bg-slate-100 rounded-xl" />
            </div>
          </div>
        }
      >
        <BlogContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function BlogContent({
  searchParams,
}: {
  searchParams?: Promise<{ tag?: string }>;
}) {
  const params = await searchParams;
  const activeTag = params?.tag;
  const [posts, tags] = await Promise.all([
    getPosts(activeTag),
    getAllTags(),
  ]);

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Engineering Notes & Articles
        </h1>
        <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
          Thoughts on full-stack architecture, software craftsmanship, scalable database design, and real-world lessons from shipping production code.
        </p>

        {/* Tag Filters */}
        {tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <Link
              href="/blog"
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                !activeTag
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              All Articles
            </Link>
            {tags.map((t) => {
              const isSelected = activeTag === t.slug;
              return (
                <Link
                  key={t.id}
                  href={`/blog?tag=${t.slug}`}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    isSelected
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  #{t.name}
                  {t._count.posts > 0 && (
                    <span className="ml-1 opacity-70">({t._count.posts})</span>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Post List */}
      <div className="divide-y divide-slate-100">
        {posts.map((post) => (
          <article
            key={post.id}
            className="group py-8 sm:py-10 first:pt-0 space-y-3"
          >
            <div className="flex items-center space-x-3 text-xs text-slate-500">
              <span className="flex items-center">
                <Clock className="mr-1.5 h-3.5 w-3.5" />
                {post.readingTime}
              </span>
              <span>•</span>
              <span className="flex items-center">
                <Calendar className="mr-1.5 h-3.5 w-3.5" />
                {post.publishedAt
                  ? new Intl.DateTimeFormat("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    }).format(new Date(post.publishedAt))
                  : "Recently"}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {post.excerpt}
            </p>

            <div className="flex items-center justify-between pt-2">
              <div className="flex flex-wrap gap-1.5">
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

              <Link
                href={`/blog/${post.slug}`}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center"
              >
                <span>Read article</span>
                <ChevronRight className="ml-0.5 h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}

        {posts.length === 0 && (
          <div className="text-center py-16 space-y-3">
            <p className="text-slate-500 text-sm">No articles found in this category.</p>
            <Link
              href="/blog"
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              Clear filter
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
