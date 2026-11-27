"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  updateSiteSettingsAction,
  uploadResumeAction,
} from "@/lib/actions/admin";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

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
  hourlyRate?: string | null;
  projectStartingRate?: string | null;
  retainerMonthlyRate?: string | null;
  advisoryWeeklyRate?: string | null;
  budgetOptions?: string[] | null;
  resumeUrl?: string | null;
  resumeLabel?: string | null;
  resumeDownloads?: number;
}

  export function SettingsForm({
    initialSettings,
  }: {
    initialSettings: SettingsData;
  }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const [heroTitle, setHeroTitle] = useState(initialSettings.heroTitle);
    const [heroSubtitle, setHeroSubtitle] = useState(
      initialSettings.heroSubtitle
    );
    const [availableForWork, setAvailableForWork] = useState(
      initialSettings.availableForWork
    );
    const [availabilityText, setAvailabilityText] = useState(
      initialSettings.availabilityText
    );
    const [email, setEmail] = useState(initialSettings.email);
    const [githubUrl, setGithubUrl] = useState(initialSettings.githubUrl || "");
    const [linkedinUrl, setLinkedinUrl] = useState(
      initialSettings.linkedinUrl || ""
    );
    const [defaultSeoTitle, setDefaultSeoTitle] = useState(
      initialSettings.defaultSeoTitle || ""
    );
    const [defaultSeoDescription, setDefaultSeoDescription] = useState(
      initialSettings.defaultSeoDescription || ""
    );
    const [hourlyRate, setHourlyRate] = useState(
      initialSettings.hourlyRate || "₹2,500 / hr"
    );
    const [projectStartingRate, setProjectStartingRate] = useState(
      initialSettings.projectStartingRate || "₹7,999"
    );
    const [retainerMonthlyRate, setRetainerMonthlyRate] = useState(
      initialSettings.retainerMonthlyRate || "₹1,499 / month"
    );
    const [advisoryWeeklyRate, setAdvisoryWeeklyRate] = useState(
      initialSettings.advisoryWeeklyRate || "₹24,999"
    );
    const [budgetOptionsStr, setBudgetOptionsStr] = useState(
      initialSettings.budgetOptions
        ? initialSettings.budgetOptions.join(", ")
        : "₹7,999 (Starter Launch), ₹14,999 (SEO Growth Pro), ₹24,999 (AI & Scale Engine), ₹1,499/mo (Care & Security Plan)"
    );
    const [resumeUrl, setResumeUrl] = useState(
      initialSettings.resumeUrl || null
    );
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
        toast.success("Uploaded new Resume PDF to /api/resume");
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
        const budgetOptions = budgetOptionsStr
          .split(",")
          .map((b) => b.trim())
          .filter(Boolean);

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
          hourlyRate: hourlyRate || undefined,
          projectStartingRate: projectStartingRate || undefined,
          retainerMonthlyRate: retainerMonthlyRate || undefined,
          advisoryWeeklyRate: advisoryWeeklyRate || undefined,
          budgetOptions: budgetOptions.length > 0 ? budgetOptions : undefined,
        });

        toast.success("Settings saved! Public hero updated");
        router.refresh();
      } catch {
        toast.error("Failed to update site settings");
      } finally {
        setLoading(false);
      }
    }

    const inputCls =
      "w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary";

    return (
                <form onSubmit={handleSubmit} className="space-y-5 max-w-4xl">
                  {/* Availability & Hero Settings */}
                  <div className="p-5 rounded-2xl bento-card space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/[0.06]">
                      <div>
                        <div className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white">
                          Availability Status Pill
                        </div>
                        <div className="text-[11px] text-zinc-400">
                          Controls the green pulsing status badge in navbar &amp; hero
                        </div>
                      </div>
                      <Switch
                        id="available"
                        checked={availableForWork}
                        onCheckedChange={setAvailableForWork}
                      />
                    </div>

                <div>
                  <label
                    htmlFor="availabilityText"
                    className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                  >
                    Availability Badge Copy
                  </label>
                  <input
                    id="availabilityText"
                    type="text"
                    value={availabilityText}
                    onChange={(e) => setAvailabilityText(e.target.value)}
                    className={inputCls}
                  />
                </div>

                    <div>
                      <label
                        htmlFor="heroTitle"
                        className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                      >
                        Hero Headline
                      </label>
                      <input
                        id="heroTitle"
                        type="text"
                        value={heroTitle}
                        onChange={(e) => setHeroTitle(e.target.value)}
                        required
                        className={inputCls}
                      />
                    </div>

                <div>
                  <label
                    htmlFor="heroSubtitle"
                    className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                  >
                    Hero Subtitle
                  </label>
                  <textarea
                    id="heroSubtitle"
                    rows={2}
                    value={heroSubtitle}
                    onChange={(e) => setHeroSubtitle(e.target.value)}
                    required
                    className={inputCls}
                  />
                </div>
              </div>

              {/* Contact & Socials */}
                  <div className="p-5 rounded-2xl bento-card space-y-4">
                    <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                      Contact &amp; Social Profiles
                    </h2>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                        >
                          Public Contact Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className={inputCls}
                        />
                      </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="github"
                          className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                        >
                          GitHub Profile URL
                        </label>
                        <input
                          id="github"
                          type="url"
                          value={githubUrl}
                          onChange={(e) => setGithubUrl(e.target.value)}
                          className={inputCls}
                        />
                      </div>

          <div>
                          <label
                            htmlFor="linkedin"
                            className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                          >
                            LinkedIn Profile URL
                          </label>
                          <input
                            id="linkedin"
                            type="url"
                            value={linkedinUrl}
                            onChange={(e) => setLinkedinUrl(e.target.value)}
                            className={inputCls}
                          />
                        </div>
                  </div>
                </div>

                {/* Pricing & Service Rates (INR) */}
                <div className="p-5 rounded-2xl bento-card space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-white/[0.06]">
                    <div>
                      <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                        Pricing &amp; Engagement Rates (₹ INR)
                      </h2>
                      <p className="text-[11px] text-zinc-400">
                        Configurable public rates used across service cards and client inquiry forms
                      </p>
                    </div>
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-bold">
                      ₹ INR
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="hourlyRate"
                        className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                      >
                        Hourly Consultation Rate
                      </label>
                      <input
                        id="hourlyRate"
                        type="text"
                        value={hourlyRate}
                        onChange={(e) => setHourlyRate(e.target.value)}
                        placeholder="e.g. ₹2,500 / hr"
                        className={inputCls}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="projectStartingRate"
                        className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                      >
                        Starting Project Rate (MVP)
                      </label>
                      <input
                        id="projectStartingRate"
                        type="text"
                        value={projectStartingRate}
                        onChange={(e) => setProjectStartingRate(e.target.value)}
                        placeholder="e.g. ₹75,000"
                        className={inputCls}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="retainerMonthlyRate"
                        className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                      >
                        Monthly Engineering Retainer
                      </label>
                      <input
                        id="retainerMonthlyRate"
                        type="text"
                        value={retainerMonthlyRate}
                        onChange={(e) => setRetainerMonthlyRate(e.target.value)}
                        placeholder="e.g. ₹1,50,000 / mo"
                        className={inputCls}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="advisoryWeeklyRate"
                        className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                      >
                        Weekly Advisory &amp; Code Audit Rate
                      </label>
                      <input
                        id="advisoryWeeklyRate"
                        type="text"
                        value={advisoryWeeklyRate}
                        onChange={(e) => setAdvisoryWeeklyRate(e.target.value)}
                        placeholder="e.g. ₹40,000 / week"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="budgetOptions"
                      className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                    >
                      Client Inquiry Budget Tiers (Comma-separated)
                    </label>
                    <input
                      id="budgetOptions"
                      type="text"
                      value={budgetOptionsStr}
                      onChange={(e) => setBudgetOptionsStr(e.target.value)}
                      placeholder="₹7,999 (Starter Launch), ₹14,999 (SEO Growth Pro), ₹24,999 (AI & Scale Engine), ₹1,499/mo (Care & Security Plan)"
                      className={inputCls}
                    />
                  </div>
                </div>

                {/* SEO Defaults */}
                <div className="p-5 rounded-2xl bento-card space-y-4">
                  <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                    Search Engine Optimization (SEO)
                  </h2>

                  <div>
                    <label
                      htmlFor="defaultSeoTitle"
                      className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                    >
                      Default Meta Title
                    </label>
                    <input
                      id="defaultSeoTitle"
                      type="text"
                      value={defaultSeoTitle}
                      onChange={(e) => setDefaultSeoTitle(e.target.value)}
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="defaultSeoDescription"
                      className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
                    >
                      Default Meta Description
                    </label>
                    <textarea
                      id="defaultSeoDescription"
                      rows={2}
                      value={defaultSeoDescription}
                      onChange={(e) => setDefaultSeoDescription(e.target.value)}
                      className={inputCls}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 px-4 rounded-xl bg-primary hover:opacity-90 text-primary-foreground text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>Save &amp; Purge Cache Tag: settings</span>
                  </button>
                </div>

                {/* Curriculum Vitae (Resume) */}
                    <div className="p-5 rounded-2xl bento-card space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                          Active Curriculum Vitae
                        </span>
                        <span className="font-mono text-xs text-primary">
                          {initialSettings.resumeDownloads || 0} downloads
                        </span>
                      </div>

                <div className="font-mono text-xs text-zinc-400">
                  {resumeUrl
                    ? initialSettings.resumeLabel || resumeUrl
                    : "No resume PDF currently uploaded."}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <a
                    href="/api/resume"
                    target="_blank"
                    className="py-2.5 px-3 rounded-xl bg-zinc-100 dark:bg-white/[0.07] text-xs font-medium text-zinc-900 dark:text-zinc-100 text-center hover:bg-zinc-200 dark:hover:bg-white/15 transition"
                  >
                    Test /api/resume
                  </a>

                  <label className="py-2.5 px-3 rounded-xl bg-primary hover:opacity-90 text-primary-foreground text-xs font-semibold text-center cursor-pointer transition flex items-center justify-center gap-2">
                    {resumeLoading ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Uploading PDF...</span>
                      </>
                    ) : (
                      <span>Upload New PDF</span>
                    )}
                    <input
                      id="resumeFile"
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={handleResumeUpload}
                      disabled={resumeLoading}
                      className="hidden"
                    />
                  </label>
                </div>
            </div>
          </form>
          );
}
