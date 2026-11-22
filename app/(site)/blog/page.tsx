import { Suspense } from "react";
import Link from "next/link";
import { getPosts, getAllTags } from "@/lib/queries/site";
import { BlogExplorer } from "@/components/site/blog-explorer";

export const metadata = {
  title: "Engineering Blog & Notes | Rahul Tanwar",
  description:
    "Notes on systems architecture, Next.js internals, PostgreSQL scalability, and production performance.",
};

export default function BlogPage({
  searchParams,
}: {
  searchParams?: Promise<{ tag?: string }>;
}) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-6 md:py-12">
      <Suspense
        fallback={
          <div className="space-y-4 animate-pulse">
            <div className="h-7 w-52 bg-zinc-200 dark:bg-white/10 rounded" />
            <div className="h-10 w-full bg-zinc-200 dark:bg-white/10 rounded-xl" />
            <div className="h-32 bg-zinc-200 dark:bg-white/10 rounded-2xl" />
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
  const [posts, tags] = await Promise.all([getPosts(), getAllTags()]);

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="font-mono text-[10.5px] text-indigo-500 dark:text-indigo-400">
            /blog
          </span>
          <Link
            href="/feed.xml"
            className="font-mono text-[10.5px] text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition"
          >
            RSS /feed.xml ↗
          </Link>
        </div>

        <h1 className="font-display text-xl md:text-3xl font-extrabold text-zinc-900 dark:text-white mb-1.5">
          Engineering Blog
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
          Notes on systems architecture, Next.js internals, and performance.
        </p>
      </div>

      <BlogExplorer posts={posts} tags={tags} initialTag={activeTag} />
    </div>
  );
}
