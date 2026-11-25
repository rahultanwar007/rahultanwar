import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProjectForm } from "../../project-form";

export const metadata = {
  title: "Edit Project | Admin",
};

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await prisma.project.findUnique({
    where: { id },
    include: { coverMedia: true, mobileCoverMedia: true },
  });

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
          <div className="font-mono text-[10.5px] text-primary">
            EDITING
          </div>
          <h1 className="font-display text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white mt-0.5">
            Edit Project: {project.title}
          </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Update case study details, tech stack, and links.
            </p>
          </div>

          <ProjectForm
            projectId={project.id}
            initialData={{
              title: project.title,
              slug: project.slug,
              summary: project.summary,
              content: project.content || "",
              category: project.category,
              techStack: project.techStack,
              metrics: project.metrics || "",
              liveUrl: project.liveUrl || "",
              repoUrl: project.repoUrl || "",
              featured: project.featured,
              status: project.status as "DRAFT" | "PUBLISHED",
              coverMediaId: project.coverMediaId || "",
              mobileCoverMediaId: project.mobileCoverMediaId || "",
              coverUrl: project.coverMedia?.url || null,
              mobileCoverUrl: project.mobileCoverMedia?.url || null,
              screenshotCapturedAt: project.screenshotCapturedAt
                ? project.screenshotCapturedAt.toISOString()
                : null,
            }}
          />
      </div>
      );
}
