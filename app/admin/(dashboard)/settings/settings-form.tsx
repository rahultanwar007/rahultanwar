"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateSiteSettingsAction, uploadResumeAction } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";
import { Loader2, Save, FileText, ExternalLink, Download } from "lucide-react";

export interface SettingsData {
  heroTitle: string;
  heroSubtitle: string;
  availableForWork: boolean;
  availabilityText: string;
  email: string;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  defaultSeoTitle?: string | null;
  defaultSeoDescription?: string | null;
  resumeUrl?: string | null;
  resumeDownloads?: number;
}

export function SettingsForm({ initialSettings }: { initialSettings: SettingsData }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [heroTitle, setHeroTitle] = useState(initialSettings.heroTitle);
  const [heroSubtitle, setHeroSubtitle] = useState(initialSettings.heroSubtitle);
  const [availableForWork, setAvailableForWork] = useState(initialSettings.availableForWork);
  const [availabilityText, setAvailabilityText] = useState(initialSettings.availabilityText);
  const [email, setEmail] = useState(initialSettings.email);
  const [githubUrl, setGithubUrl] = useState(initialSettings.githubUrl || "");
  const [linkedinUrl, setLinkedinUrl] = useState(initialSettings.linkedinUrl || "");
  const [defaultSeoTitle, setDefaultSeoTitle] = useState(initialSettings.defaultSeoTitle || "");
  const [defaultSeoDescription, setDefaultSeoDescription] = useState(
    initialSettings.defaultSeoDescription || ""
  );
  const [resumeUrl, setResumeUrl] = useState(initialSettings.resumeUrl || null);
  const [resumeLoading, setResumeLoading] = useState(false);

  async function handleResumeUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setResumeLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await uploadResumeAction(formData);
      setResumeUrl(res.url);
      toast.success("Resume PDF uploaded successfully!");
      router.refresh();
    } catch {
      toast.error("Failed to upload resume PDF");
    } finally {
      setResumeLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      await updateSiteSettingsAction({
        heroTitle,
        heroSubtitle,
        availableForWork,
        availabilityText,
        email,
        githubUrl: githubUrl || undefined,
        linkedinUrl: linkedinUrl || undefined,
        defaultSeoTitle: defaultSeoTitle || undefined,
        defaultSeoDescription: defaultSeoDescription || undefined,
      });

      toast.success("Site settings updated successfully");
      router.refresh();
    } catch {
      toast.error("Failed to update site settings");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      <div className="flex justify-end">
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
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Save Settings
            </>
          )}
        </Button>
      </div>

      {/* Availability Status */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Availability & Status</CardTitle>
          <CardDescription>
            Controls the green availability pill on the homepage and navbar.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="available">Available for Work Toggle</Label>
              <div className="text-xs text-slate-500">
                Displays green pulsing status badge
              </div>
            </div>
            <Switch
              id="available"
              checked={availableForWork}
              onCheckedChange={setAvailableForWork}
            />
          </div>

          <div className="space-y-1.5 pt-2">
            <Label htmlFor="availabilityText">Availability Badge Text</Label>
            <Input
              id="availabilityText"
              value={availabilityText}
              onChange={(e) => setAvailabilityText(e.target.value)}
              placeholder="e.g. Available for new projects"
            />
          </div>
        </CardContent>
      </Card>

      {/* Hero Copy */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Homepage Hero</CardTitle>
          <CardDescription>
            Main headline and supporting description on the homepage.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="heroTitle">Hero Headline</Label>
            <Input
              id="heroTitle"
              value={heroTitle}
              onChange={(e) => setHeroTitle(e.target.value)}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="heroSubtitle">Hero Subtitle</Label>
            <Textarea
              id="heroSubtitle"
              rows={3}
              value={heroSubtitle}
              onChange={(e) => setHeroSubtitle(e.target.value)}
              required
            />
          </div>
        </CardContent>
      </Card>

      {/* Contact & Socials */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Contact & Social Profiles</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Public Contact Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="github">GitHub Profile URL</Label>
              <Input
                id="github"
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="linkedin">LinkedIn Profile URL</Label>
              <Input
                id="linkedin"
                type="url"
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Default SEO */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Search Engine Optimization (SEO)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="defaultSeoTitle">Default Meta Title</Label>
            <Input
              id="defaultSeoTitle"
              value={defaultSeoTitle}
              onChange={(e) => setDefaultSeoTitle(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="defaultSeoDescription">Default Meta Description</Label>
            <Textarea
              id="defaultSeoDescription"
              rows={3}
              value={defaultSeoDescription}
              onChange={(e) => setDefaultSeoDescription(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Curriculum Vitae (Resume) */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="text-base flex items-center justify-between">
            <span>Curriculum Vitae (Resume)</span>
            <span className="text-xs font-normal text-slate-500 flex items-center">
              <Download className="mr-1 h-3.5 w-3.5" />
              {initialSettings.resumeDownloads || 0} total downloads
            </span>
          </CardTitle>
          <CardDescription>
            Upload your CV PDF. The public &quot;Download Resume&quot; link and &lt;code&gt;/api/resume&lt;/code&gt; endpoint always serve the latest uploaded file and track download metrics.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {resumeUrl ? (
            <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="text-xs font-medium text-slate-800">Current Resume Active</div>
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-blue-600 hover:underline flex items-center"
                  >
                    <span>View current file</span>
                    <ExternalLink className="h-3 w-3 ml-1" />
                  </a>
                </div>
              </div>
              <a
                href="/api/resume"
                target="_blank"
                className="text-xs font-medium text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded shadow-xs hover:bg-slate-50"
              >
                Test Download URL
              </a>
            </div>
          ) : (
            <div className="text-xs text-amber-600 bg-amber-50 p-2.5 rounded-lg border border-amber-200">
              No resume PDF currently uploaded.
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="resumeFile" className="text-xs">
              Upload New Resume PDF
            </Label>
            <div className="flex items-center space-x-3">
              <Input
                id="resumeFile"
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleResumeUpload}
                disabled={resumeLoading}
                className="text-xs cursor-pointer"
              />
              {resumeLoading && <Loader2 className="h-4 w-4 animate-spin text-blue-600" />}
            </div>
          </div>
        </CardContent>
      </Card>
    </form>
  );
}

