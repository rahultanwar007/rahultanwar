"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createProjectAction,
  updateProjectAction,
  type ProjectInput,
} from "@/lib/actions/admin";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const CATEGORY_OPTIONS = [
  "Full-Stack",
  "Backend & API",
  "AI & ML",
  "Frontend",
];

export function ProjectForm({
  projectId,
  initialData,
}: {
  projectId?: string;
  initialData?: Partial<ProjectInput>;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState(initialData?.title || "");
  const [slug, setSlug] = useState(initialData?.slug || "");
  const [summary, setSummary] = useState(initialData?.summary || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [category, setCategory] = useState(
    initialData?.category || "Full-Stack"
  );
  const [techStackStr, setTechStackStr] = useState(
    initialData?.techStack
      ? initialData.techStack.join(", ")
      : "Next.js, TypeScript, PostgreSQL"
  );
  const [metrics, setMetrics] = useState(
    initialData?.metrics || "-50% P99 Latency"
  );
  const [liveUrl, setLiveUrl] = useState(initialData?.liveUrl || "");
  const [repoUrl, setRepoUrl] = useState(initialData?.repoUrl || "");
  const [featured, setFeatured] = useState(initialData?.featured ?? true);
  const [status, setStatus] = useState<"DRAFT" | "PUBLISHED">(
    initialData?.status || "PUBLISHED"
  );
  const [coverMediaId, setCoverMediaId] = useState(
    initialData?.coverMediaId || ""
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title || !summary) {
      toast.error("Please fill in required fields.");
      return;
    }

    setLoading(true);

    const techStack = techStackStr
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload: ProjectInput = {
      title,
      slug: slug || undefined,
      summary,
      content,
      category,
      techStack,
      metrics: metrics || undefined,
      liveUrl: liveUrl || undefined,
      repoUrl: repoUrl || undefined,
      coverMediaId: coverMediaId || undefined,
      featured,
      status,
    };

    try {
      if (projectId) {
        await updateProjectAction(projectId, payload);
        toast.success("Project updated & revalidated");
      } else {
        await createProjectAction(payload);
        toast.success("Project created & synced to public site");
      }
      router.push("/admin/projects");
      router.refresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to save project";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
      <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
        <div className="flex items-center justify-between">
          <Link
            href="/admin/projects"
            className="text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition"
          >
            ← Projects
          </Link>

            <button
          type="submit"
            disabled={loading}
            className="px-4 py-2 rounded-xl bg-primary hover:opacity-90 text-primary-foreground text-xs font-semibold transition flex items-center gap-2 disabled:opacity-60"
          >
          {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          <span>{projectId ? "Save & Revalidate Cache" : "Create & Publish"}</span>
        </button>
      </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Main Details */}
                <div className="md:col-span-2 space-y-5">
                  <div className="p-5 rounded-2xl bento-card space-y-4">
                    <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                      Project Information
                    </h2>

                    <div>
                      <label
                        htmlFor="title"
                        className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                      >
                        Project Title *
                      </label>
                      <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. HyperScale Stream Router"
                        required
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="slug"
                        className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                      >
                        Slug (URL path)
                      </label>
                      <input
                        id="slug"
                        type="text"
                        value={slug}
                        onChange={(e) => setSlug(e.target.value)}
                        placeholder="auto-generated-from-title"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 font-mono text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                      />
                    </div>

                <div>
                  <label
                    htmlFor="summary"
                    className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                  >
                    Summary *
                  </label>
                  <textarea
                    id="summary"
                    rows={3}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="High-level description of what this system delivers..."
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                  />
                </div>

                      <div>
                        <label
                          htmlFor="content"
                          className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                        >
                          Case Study Content (HTML)
                        </label>
                        <textarea
                          id="content"
                          rows={7}
                          value={content}
                          onChange={(e) => setContent(e.target.value)}
                          placeholder="<h2>01 // Problem Statement</h2><p>Describe architecture, execution, and results...</p>"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 font-mono text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                        />
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bento-card space-y-4">
                      <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                        Links &amp; Impact Metrics
                      </h2>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label
                            htmlFor="liveUrl"
                            className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                          >
                            Live Demo URL
                          </label>
                          <input
                            id="liveUrl"
                            type="url"
                            value={liveUrl}
                            onChange={(e) => setLiveUrl(e.target.value)}
                            placeholder="https://example.com"
                            className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 font-mono text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                          />
                        </div>

              <div>
                            <label
                              htmlFor="repoUrl"
                              className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                            >
                              GitHub Repository URL
                            </label>
                            <input
                              id="repoUrl"
                              type="url"
                              value={repoUrl}
                              onChange={(e) => setRepoUrl(e.target.value)}
                              placeholder="https://github.com/..."
                              className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 font-mono text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                            />
                          </div>
                    </div>

                    {/* Live Screenshot Preview Box */}
                    {liveUrl && (
                      <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50/50 dark:bg-obsidian-950/50 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-medium text-zinc-700 dark:text-zinc-200">
                            Live Website Screenshot Preview
                          </span>
                          <span className="text-[10px] font-mono text-primary">
                            Auto-captured from Live URL
                          </span>
                        </div>
                        <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden border border-zinc-200 dark:border-white/10 bg-black/5">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={`https://api.microlink.io/?url=${encodeURIComponent(
                              liveUrl
                            )}&screenshot=true&meta=false&embed=screenshot.url`}
                            alt="Live screenshot preview"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="metrics"
                        className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                      >
                        Impact Metric Badge
                      </label>
                      <input
                        id="metrics"
                        type="text"
                        value={metrics}
                        onChange={(e) => setMetrics(e.target.value)}
                        placeholder="e.g. -62% P99 Latency · 48k events/sec"
                        className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 font-mono text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                </div>

                {/* Sidebar Controls */}
                      <div className="space-y-5">
                        <div className="p-5 rounded-2xl bento-card space-y-4">
                          <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                            Settings &amp; Status
                          </h2>

                          <div>
                            <label
                              htmlFor="status"
                              className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                            >
                              Publish Status
                            </label>
                            <select
                              id="status"
                              value={status}
                              onChange={(e) =>
                                setStatus(e.target.value as "DRAFT" | "PUBLISHED")
                              }
                              className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                            >
                              <option value="PUBLISHED">PUBLISHED</option>
                              <option value="DRAFT">DRAFT</option>
                            </select>
                          </div>

                              <div>
                                <label
                                  htmlFor="category"
                                  className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                                >
                                  Category
                                </label>
                                <select
                                  id="category"
                                  value={category}
                                  onChange={(e) => setCategory(e.target.value)}
                                  className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                                >
                                  {CATEGORY_OPTIONS.map((opt) => (
                                    <option key={opt} value={opt}>
                                      {opt}
                                    </option>
                                  ))}
                                  {!CATEGORY_OPTIONS.includes(category) && (
                                    <option value={category}>{category}</option>
                                  )}
                                </select>
                              </div>

                              <div className="flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-white/[0.06]">
                                <div>
                                  <div className="text-xs font-medium text-zinc-900 dark:text-white">
                                    Featured Project
                                  </div>
                                  <div className="text-[11px] text-zinc-400">
                                    Pin to homepage top
                                  </div>
                                </div>
                            <Switch
                              id="featured"
                              checked={featured}
                              onCheckedChange={setFeatured}
                            />
                          </div>
                        </div>

                        <div className="p-5 rounded-2xl bento-card space-y-2">
                          <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                            Tech Stack
                          </h2>
                          <label
                            htmlFor="techStack"
                            className="block text-[11px] text-zinc-500 dark:text-zinc-400"
                          >
                            Comma-separated tags
                          </label>
                          <input
                            id="techStack"
                            type="text"
                            value={techStackStr}
                            onChange={(e) => setTechStackStr(e.target.value)}
                            placeholder="Next.js, TypeScript, PostgreSQL"
                            className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 font-mono text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                          />
                        </div>

                        {/* Custom Cover Media ID */}
                        <div className="p-5 rounded-2xl bento-card space-y-2">
                          <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                            Cover Image / Media
                          </h2>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                            Optional Media Asset ID. If left blank and a Live Demo URL is provided, a live screenshot will automatically be fetched.
                          </p>
                          <input
                            id="coverMediaId"
                            type="text"
                            value={coverMediaId}
                            onChange={(e) => setCoverMediaId(e.target.value)}
                            placeholder="Media ID from /admin/media"
                            className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 font-mono text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                          />
                        </div>
                      </div>
                    </div>
                  </form>
                  );
}
