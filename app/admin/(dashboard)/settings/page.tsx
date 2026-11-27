import { prisma } from "@/lib/prisma";
import { SettingsForm } from "./settings-form";
import { env, SITE_EMAIL } from "@/lib/env";

export const metadata = {
  title: "Site Settings & CV | Admin",
};

export default async function AdminSettingsPage() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: "singleton" },
    include: { resumeMedia: true },
  });

  const initialSettings = {
    heroTitle:
      settings?.heroTitle ||
      "Architecting resilient web platforms & applied AI.",
    heroSubtitle:
      settings?.heroSubtitle ||
      "Full-stack software engineer crafting sub-50ms distributed APIs, Next.js products, and high-craft interfaces.",
    availableForWork: settings?.availableForWork ?? true,
    availabilityText:
      settings?.availabilityText || "Available for Q4/Q1 Engineering",
    email: env.NEXT_EMAIL || settings?.email || SITE_EMAIL,
    githubUrl: settings?.githubUrl || "https://github.com/rahultanwar",
    linkedinUrl: settings?.linkedinUrl || "https://linkedin.com/in/rahultanwar",
    defaultSeoTitle:
      settings?.defaultSeoTitle ||
      "Rahul Tanwar — Full-Stack Software Engineer",
    defaultSeoDescription:
      settings?.defaultSeoDescription ||
      "Portfolio of Rahul Tanwar — Full-stack software engineer crafting sub-50ms distributed APIs, Next.js products, applied AI systems, and high-craft interfaces.",
    hourlyRate: settings?.hourlyRate || "₹2,500 / hr",
    projectStartingRate: settings?.projectStartingRate || "₹7,999",
    retainerMonthlyRate: settings?.retainerMonthlyRate || "₹1,499 / month",
    advisoryWeeklyRate: settings?.advisoryWeeklyRate || "₹24,999",
    budgetOptions: settings?.budgetOptions || [
      "₹7,999 (Starter Launch)",
      "₹14,999 (SEO Growth Pro)",
      "₹24,999 (AI & Scale Engine)",
      "₹1,499/mo (Care & Security Plan)",
    ],
    resumeUrl: settings?.resumeMedia?.url || null,
    resumeLabel:
      settings?.resumeMedia?.alt ||
      settings?.resumeMedia?.key.split("/").pop() ||
      null,
    resumeDownloads: settings?.resumeDownloads || 0,
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white">
          Site Settings &amp; CV
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          Edits update public homepage instantaneously via cache tag invalidation.
        </p>
      </div>

      <SettingsForm initialSettings={initialSettings} />
    </div>
  );
}
