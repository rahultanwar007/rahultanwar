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
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white">
          Site Content &amp; Blocks
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          No-code structured homepage sections synced directly to PostgreSQL.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="p-8 text-center text-xs text-zinc-400">
            Loading content blocks...
          </div>
        }
      >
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
