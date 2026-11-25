"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createProjectAction,
  updateProjectAction,
  captureProjectScreenshotsAction,
  type ProjectInput,
} from "@/lib/actions/admin";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Loader2, RefreshCw, Monitor, Smartphone } from "lucide-react";

const CATEGORY_OPTIONS = [
  "Full-Stack",
  "Backend & API",
  "AI & ML",
  "Frontend",
];

interface ProjectFormInitialData extends Partial<ProjectInput> {
  coverUrl?: string | null;
  mobileCoverUrl?: string | null;
  screenshotCapturedAt?: string | null;
}

export function ProjectForm({
  projectId,
  initialData,
}: {
  projectId?: string;
  initialData?: ProjectFormInitialData;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");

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
  const [mobileCoverMediaId, setMobileCoverMediaId] = useState(
    initialData?.mobileCoverMediaId || ""
  );
  const [coverUrl, setCoverUrl] = useState<string | null>(
    initialData?.coverUrl || null
  );
  const [mobileCoverUrl, setMobileCoverUrl] = useState<string | null>(
    initialData?.mobileCoverUrl || null
  );
  const [capturedAt, setCapturedAt] = useState<string | null>(
    initialData?.screenshotCapturedAt || null
  );

  async function handleRecapture() {
    if (!projectId || !liveUrl || capturing) return;
    setCapturing(true);
    try {
      const res = await captureProjectScreenshotsAction(projectId);
      setCoverMediaId(res.project.coverMediaId || "");
      setMobileCoverMediaId(res.project.mobileCoverMediaId || "");
      setCoverUrl(res.project.coverMedia?.url || null);
      setMobileCoverUrl(res.project.mobileCoverMedia?.url || null);
      setCapturedAt(
        res.project.screenshotCapturedAt
          ? new Date(res.project.screenshotCapturedAt).toISOString()
          : new Date().toISOString()
      );
      toast.success("Fresh desktop & mobile screenshots saved to Cloudinary!");
      router.refresh();
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to capture screenshots";
      toast.error(msg);
    } finally {
      setCapturing(false);
    }
  }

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
      mobileCoverMediaId: mobileCoverMediaId || undefined,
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
                    {(liveUrl || coverUrl || mobileCoverUrl) && (
                      <div className="p-3.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50/50 dark:bg-obsidian-950/50 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="text-[11px] font-medium text-zinc-700 dark:text-zinc-200 block">
                              Responsive Website Preview
                            </span>
                            <span className="text-[10px] font-mono text-zinc-400">
                              {capturedAt
                                ? `Cached to Cloudinary on ${new Date(
                                    capturedAt
                                  ).toLocaleDateString()}`
                                : "Daily Edge-cached proxy preview"}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <div className="inline-flex rounded-lg border border-zinc-200 dark:border-white/10 p-0.5 bg-white dark:bg-obsidian-900">
                              <button
                                type="button"
                                onClick={() => setPreviewMode("desktop")}
                                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-medium transition ${
                                  previewMode === "desktop"
                                    ? "bg-primary text-primary-foreground"
                                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                                }`}
                              >
                                <Monitor className="w-3 h-3" />
                                <span>Desktop</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setPreviewMode("mobile")}
                                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-medium transition ${
                                  previewMode === "mobile"
                                    ? "bg-primary text-primary-foreground"
                                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                                }`}
                              >
                                <Smartphone className="w-3 h-3" />
                                <span>Mobile</span>
                              </button>
                            </div>

                            {projectId && liveUrl && (
                              <button
                                type="button"
                                onClick={handleRecapture}
                                disabled={capturing}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-[10px] font-semibold transition disabled:opacity-50"
                              >
                                {capturing ? (
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                ) : (
                                  <RefreshCw className="w-3 h-3" />
                                )}
                                <span>
                                  {capturing
                                    ? "Capturing..."
                                    : "Refresh & Cache"}
                                </span>
                              </button>
                            )}
                          </div>
                        </div>

                        <div
                          className={`mx-auto rounded-lg overflow-hidden border border-zinc-200 dark:border-white/10 bg-black/5 ${
                            previewMode === "mobile"
                              ? "w-56 aspect-[390/844] max-h-96"
                              : "w-full aspect-[16/10]"
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={
                              previewMode === "mobile"
                                ? mobileCoverUrl ||
                                  `/api/screenshot?url=${encodeURIComponent(
                                    liveUrl
                                  )}&viewport=mobile`
                                : coverUrl ||
                                  `/api/screenshot?url=${encodeURIComponent(
                                    liveUrl
                                  )}&viewport=desktop`
                            }
                            alt={`${previewMode} screenshot preview`}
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
                        <div className="p-5 rounded-2xl bento-card space-y-3">
                          <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                            Cover Images (Desktop &amp; Mobile)
                          </h2>
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                            Populated automatically when refreshing live screenshots, or enter Media IDs manually.
                          </p>
                          <div>
                            <label
                              htmlFor="coverMediaId"
                              className="block text-[10.5px] font-medium text-zinc-500 mb-1"
                            >
                              Desktop Media ID
                            </label>
                            <input
                              id="coverMediaId"
                              type="text"
                              value={coverMediaId}
                              onChange={(e) => setCoverMediaId(e.target.value)}
                              placeholder="Desktop Media ID"
                              className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 font-mono text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="mobileCoverMediaId"
                              className="block text-[10.5px] font-medium text-zinc-500 mb-1"
                            >
                              Mobile Media ID
                            </label>
                            <input
                              id="mobileCoverMediaId"
                              type="text"
                              value={mobileCoverMediaId}
                              onChange={(e) => setMobileCoverMediaId(e.target.value)}
                              placeholder="Mobile Media ID"
                              className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 font-mono text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                  );
}
