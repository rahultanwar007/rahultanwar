import { prisma } from "@/lib/prisma";
import { SettingsForm } from "./settings-form";

export const metadata = {
  title: "Site Settings | Admin",
};

export default async function AdminSettingsPage() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: "singleton" },
    include: { resumeMedia: true },
  });

  const initialSettings = {
    heroTitle: settings?.heroTitle || "Building High-Performance Web Apps & Startup MVPs",
    heroSubtitle:
      settings?.heroSubtitle ||
      "Full-stack engineer specializing in Next.js, TypeScript, PostgreSQL, and scalable cloud architectures.",
    availableForWork: settings?.availableForWork ?? true,
    availabilityText: settings?.availabilityText || "Available for new projects",
    email: settings?.email || "tanwar.rahul95@gmail.com",
    githubUrl: settings?.githubUrl || "https://github.com/rahultanwar",
    linkedinUrl: settings?.linkedinUrl || "https://linkedin.com/in/rahultanwar",
    defaultSeoTitle:
      settings?.defaultSeoTitle ||
      "Rahul Tanwar | Software Engineer & Freelance Developer",
    defaultSeoDescription:
      settings?.defaultSeoDescription ||
      "Portfolio of Rahul Tanwar — Software Engineer with production experience in Next.js, React, Node.js, and cloud architectures.",
    resumeUrl: settings?.resumeMedia?.url || null,
    resumeDownloads: settings?.resumeDownloads || 0,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Site Configuration & Settings
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Update availability status, hero messaging, social profiles, and SEO defaults.
        </p>
      </div>

      <SettingsForm initialSettings={initialSettings} />
    </div>
  );
}

