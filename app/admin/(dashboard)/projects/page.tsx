import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { DeleteProjectButton } from "./delete-button";
import { ProjectQuickToggles } from "./project-quick-toggles";

export const metadata = {
  title: "Projects CMS | Admin",
};

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({
    orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
    include: { coverMedia: true, mobileCoverMedia: true },
  });

  return (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
                <h1 className="font-display text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white">
                  Projects ({projects.length})
                </h1>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Tap status pill to publish/unpublish live
                  </p>
                </div>

                <Link
                  href="/admin/projects/new"
                  className="px-3.5 py-2 rounded-xl bg-primary hover:opacity-90 text-primary-foreground text-xs font-semibold transition shrink-0"
                >
                  + New Project
                </Link>
            </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {projects.map((project) => (
                        <div
                          key={project.id}
                          className="p-4 rounded-2xl bento-card flex flex-col justify-between"
                        >
                          <div>
                            <ProjectQuickToggles
                              id={project.id}
                              status={project.status}
                              featured={project.featured}
                              category={project.category}
                              liveUrl={project.liveUrl}
                            />

                    <Link
                      href={`/admin/projects/${project.id}/edit`}
                      className="text-sm font-bold text-zinc-900 dark:text-white hover:text-primary dark:hover:text-primary transition block"
                    >
                      {project.title}
                    </Link>
                    <div className="font-mono text-[10.5px] text-zinc-400 mt-0.5 mb-3">
                      /projects/{project.slug}
                    </div>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {project.techStack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.06] font-mono text-[10px] text-zinc-600 dark:text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-white/[0.06]">
                    <Link
                      href={`/projects/${project.slug}`}
                      target="_blank"
                      className="text-xs text-primary font-medium hover:underline"
                    >
                      Inspect ↗
                    </Link>

                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/admin/projects/${project.id}/edit`}
                        className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-white/[0.07] text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-white/15 transition"
                      >
                        Edit
                      </Link>
                      <DeleteProjectButton id={project.id} title={project.title} />
                    </div>
                  </div>
              </div>
        ))}

              {projects.length === 0 && (
                <div className="col-span-full p-12 rounded-2xl bento-card text-center text-sm text-zinc-500">
                  No projects found. Click &quot;+ New Project&quot; to create your first case study.
                </div>
              )}
            </div>
          </div>
          );
}
