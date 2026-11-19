"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createProjectAction, updateProjectAction, type ProjectInput } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";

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
  const [category, setCategory] = useState(initialData?.category || "fullstack");
  const [techStackStr, setTechStackStr] = useState(
    initialData?.techStack ? initialData.techStack.join(", ") : "Next.js, TypeScript, PostgreSQL"
  );
  const [metrics, setMetrics] = useState(initialData?.metrics || "");
  const [liveUrl, setLiveUrl] = useState(initialData?.liveUrl || "");
  const [repoUrl, setRepoUrl] = useState(initialData?.repoUrl || "");
  const [featured, setFeatured] = useState(initialData?.featured ?? false);
  const [status, setStatus] = useState<"DRAFT" | "PUBLISHED">(
    initialData?.status || "PUBLISHED"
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
      featured,
      status,
    };

    try {
      if (projectId) {
        await updateProjectAction(projectId, payload);
        toast.success("Project updated successfully");
      } else {
        await createProjectAction(payload);
        toast.success("Project created successfully");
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
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/projects"
          className="text-xs font-semibold text-slate-500 hover:text-slate-900 flex items-center"
        >
          <ArrowLeft className="mr-1 h-3.5 w-3.5" />
          <span>Back to Projects</span>
        </Link>
        <Button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : projectId ? (
            "Update Project"
          ) : (
            "Create Project"
          )}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Details */}
        <div className="md:col-span-2 space-y-6">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Project Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. FlowMetrics — SaaS Analytics"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="slug">Slug (URL path)</Label>
                <Input
                  id="slug"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="auto-generated-from-title"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="summary">Short Summary *</Label>
                <Textarea
                  id="summary"
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="High-level description of what this product does..."
                  required
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="content">Case Study Content (HTML or Markdown)</Label>
                <Textarea
                  id="content"
                  rows={8}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="<h2>The Challenge</h2><p>Describe problem, architecture, results...</p>"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Links & Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="liveUrl">Live Demo URL</Label>
                  <Input
                    id="liveUrl"
                    type="url"
                    value={liveUrl}
                    onChange={(e) => setLiveUrl(e.target.value)}
                    placeholder="https://example.com"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="repoUrl">GitHub / Repository URL</Label>
                  <Input
                    id="repoUrl"
                    type="url"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    placeholder="https://github.com/..."
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="metrics">Impact / Highlight Metric</Label>
                <Input
                  id="metrics"
                  value={metrics}
                  onChange={(e) => setMetrics(e.target.value)}
                  placeholder="e.g. 10k+ MAU, 99.9% Uptime, &lt;50ms latency"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Controls */}
        <div className="space-y-6">
          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Settings & Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-1.5">
                <Label htmlFor="status">Publish Status</Label>
                <Select
                  value={status}
                  onValueChange={(val) => val && setStatus(val as "DRAFT" | "PUBLISHED")}
                >
                  <SelectTrigger id="status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PUBLISHED">Published</SelectItem>
                    <SelectItem value="DRAFT">Draft</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={category}
                  onValueChange={(val) => val && setCategory(val)}
                >
                  <SelectTrigger id="category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fullstack">Full Stack</SelectItem>
                    <SelectItem value="backend">Backend & API</SelectItem>
                    <SelectItem value="frontend">Frontend</SelectItem>
                    <SelectItem value="ai">AI & ML</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="space-y-0.5">
                  <Label htmlFor="featured" className="text-sm">Featured Project</Label>
                  <div className="text-xs text-slate-400">Pin to homepage top</div>
                </div>
                <Switch
                  id="featured"
                  checked={featured}
                  onCheckedChange={setFeatured}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Tech Stack</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Label htmlFor="techStack">Comma-separated tags</Label>
              <Input
                id="techStack"
                value={techStackStr}
                onChange={(e) => setTechStackStr(e.target.value)}
                placeholder="Next.js, TypeScript, PostgreSQL"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}

