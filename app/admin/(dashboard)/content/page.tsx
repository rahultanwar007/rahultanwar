import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { ContentManager } from "./content-manager";

export const metadata = {
  title: "Content Management | Admin",
};

export default async function AdminContentPage() {
  const [services, skills, experiences, testimonials] = await Promise.all([
    prisma.service.findMany({ orderBy: { order: "asc" } }),
    prisma.skill.findMany({ orderBy: [{ category: "asc" }, { order: "asc" }] }),
    prisma.experience.findMany({ orderBy: { order: "asc" } }),
    prisma.testimonial.findMany({ orderBy: { order: "asc" } }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Site Content & Profile
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Manage services offered, technical skills, career experience, and client testimonials.
        </p>
      </div>

      <Suspense fallback={<div className="p-8 text-center text-slate-400">Loading content...</div>}>
        <ContentManager
          services={services}
          skills={skills}
          experiences={experiences}
          testimonials={testimonials}
        />
      </Suspense>
    </div>
  );
}

