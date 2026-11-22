import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { DeletePostButton } from "./delete-button";
import { PostQuickToggle } from "./post-quick-toggle";

export const metadata = {
  title: "Blog CMS | Admin",
};

export default async function AdminPostsPage() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      tags: { include: { tag: true } },
    },
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white">
            Blog Posts &amp; CMS ({posts.length})
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Tap status badge to toggle live visibility
          </p>
        </div>

        <Link
          href="/admin/posts/new"
          className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition shrink-0"
        >
          + Write Article
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="p-4 rounded-2xl bento-card flex flex-col justify-between"
          >
            <div>
              <PostQuickToggle
                id={post.id}
                status={post.status}
                views={post.views}
                likes={post.likes}
              />

              <Link
                href={`/admin/posts/${post.id}/edit`}
                className="text-sm font-bold text-zinc-900 dark:text-white hover:text-indigo-500 dark:hover:text-indigo-400 leading-snug block mb-1.5 transition"
              >
                {post.title}
              </Link>

              <div className="font-mono text-[10.5px] text-zinc-400 mb-3">
                /blog/{post.slug} · {post.readingTime || "4 min read"}
              </div>

              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {post.tags.map(({ tag }) => (
                    <span
                      key={tag.id}
                      className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.06] font-mono text-[10px] text-zinc-600 dark:text-zinc-300"
                    >
                      #{tag.name}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-white/[0.06]">
              {post.status === "PUBLISHED" ? (
                <Link
                  href={`/blog/${post.slug}`}
                  target="_blank"
                  className="text-xs text-indigo-500 dark:text-indigo-400 font-medium hover:underline"
                >
                  Read Live ↗
                </Link>
              ) : (
                <span className="text-xs text-zinc-400">Draft only</span>
              )}

              <div className="flex items-center gap-1.5">
                <Link
                  href={`/admin/posts/${post.id}/edit`}
                  className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-white/[0.07] text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-white/15 transition"
                >
                  Edit
                </Link>
                <DeletePostButton id={post.id} title={post.title} />
              </div>
            </div>
          </div>
        ))}

        {posts.length === 0 && (
          <div className="col-span-full p-12 rounded-2xl bento-card text-center text-sm text-zinc-500">
            No articles found. Click &quot;+ Write Article&quot; to publish your first post.
          </div>
        )}
      </div>
    </div>
  );
}
