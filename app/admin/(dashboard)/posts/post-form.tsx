"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createPostAction,
  updatePostAction,
  type PostInput,
} from "@/lib/actions/admin";
import { TiptapEditor } from "@/components/admin/tiptap-editor";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export function PostForm({
  postId,
  initialData,
}: {
  postId?: string;
  initialData?: Partial<PostInput>;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [excerpt, setExcerpt] = useState(initialData?.excerpt || "");
  const [contentHtml, setContentHtml] = useState(
    initialData?.contentHtml || "<p></p>"
  );
  const [tagsStr, setTagsStr] = useState(
    initialData?.tags ? initialData.tags.join(", ") : "Architecture, Next.js"
  );
  const [status, setStatus] = useState<"DRAFT" | "PUBLISHED">(
    initialData?.status || "PUBLISHED"
  );
  const [seoTitle, setSeoTitle] = useState(initialData?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(
    initialData?.seoDescription || ""
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !excerpt) {
      toast.error("Please fill in required fields.");
      return;
    }

    setLoading(true);

    const tags = tagsStr
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload: PostInput = {
      title,
      slug: slug || undefined,
      excerpt,
      contentHtml,
      tags,
      status,
      seoTitle: seoTitle || undefined,
      seoDescription: seoDescription || undefined,
    };

    try {
      if (postId) {
        await updatePostAction(postId, payload);
        toast.success("Article updated");
      } else {
        await createPostAction(payload);
        toast.success("Article published");
      }
      router.push("/admin/posts");
      router.refresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to save post";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/posts"
          className="text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition"
        >
          ← Articles
        </Link>

        <button
          type="submit"
          disabled={loading}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition flex items-center gap-2 disabled:opacity-60"
        >
          {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          <span>{postId ? "Save & Revalidate Blog" : "Publish Article"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Editor Main Column */}
        <div className="lg:col-span-8">
          <div className="p-5 rounded-2xl bento-card space-y-4">
            <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
              Article Content
            </h2>

            <div>
              <label
                htmlFor="title"
                className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
              >
                Article Title *
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Distributed Consensus in Practice..."
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label
                htmlFor="slug"
                className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
              >
                Slug (URL)
              </label>
              <input
                id="slug"
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="auto-generated-from-title"
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 font-mono text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label
                htmlFor="excerpt"
                className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
              >
                Excerpt / Summary *
              </label>
              <textarea
                id="excerpt"
                rows={3}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Brief summary shown on the blog index and search results..."
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1.5">
                Tiptap Rich Editor
              </label>
              <TiptapEditor content={contentHtml} onChange={setContentHtml} />
            </div>
          </div>
        </div>

        {/* Sidebar Settings Column */}
        <div className="lg:col-span-4 space-y-5">
          <div className="p-5 rounded-2xl bento-card space-y-4">
            <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
              Publishing
            </h2>

            <div>
              <label
                htmlFor="status"
                className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
              >
                Status
              </label>
              <select
                id="status"
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as "DRAFT" | "PUBLISHED")
                }
                className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
              >
                <option value="PUBLISHED">PUBLISHED</option>
                <option value="DRAFT">DRAFT</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="tags"
                className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
              >
                Tags (comma-separated)
              </label>
              <input
                id="tags"
                type="text"
                value={tagsStr}
                onChange={(e) => setTagsStr(e.target.value)}
                placeholder="Architecture, Next.js"
                className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 font-mono text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="p-5 rounded-2xl bento-card space-y-4">
            <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
              SEO &amp; Metadata
            </h2>

            <div>
              <label
                htmlFor="seoTitle"
                className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
              >
                Custom Meta Title
              </label>
              <input
                id="seoTitle"
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="Defaults to article title"
                className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label
                htmlFor="seoDescription"
                className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
              >
                Custom Meta Description
              </label>
              <textarea
                id="seoDescription"
                rows={3}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                placeholder="Defaults to article excerpt"
                className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
