import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { DeleteProjectButton } from "./delete-button";
import { Plus, Edit3, ExternalLink, FolderGit2 } from "lucide-react";

export const metadata = {
  title: "Projects CMS | Admin",
};

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    include: { coverMedia: true },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Projects & Case Studies
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage your featured portfolio work, tech stacks, and case studies.
          </p>
        </div>

        <Link
          href="/admin/projects/new"
          className={buttonVariants({
            size: "sm",
            className: "bg-blue-600 hover:bg-blue-700 text-white shadow-sm flex items-center",
          })}
        >
          <Plus className="mr-1.5 h-4 w-4" />
          <span>Add Project</span>
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 text-xs uppercase font-semibold">
              <tr>
                <th className="py-3.5 px-4 sm:px-6">Title</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Tech Stack</th>
                <th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-4 sm:px-6">
                    <div className="flex items-center space-x-3">
                      <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold shrink-0">
                        <FolderGit2 className="h-4 w-4" />
                      </div>
                      <div>
                        <Link
                          href={`/admin/projects/${project.id}/edit`}
                          className="font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                        >
                          {project.title}
                        </Link>
                        {project.featured && (
                          <span className="ml-2 inline-flex items-center text-[10px] bg-amber-50 text-amber-700 border border-amber-200 px-1.5 py-0.2 rounded font-medium">
                            Featured
                          </span>
                        )}
                        <div className="text-xs text-slate-400">
                          /projects/{project.slug}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <Badge variant="outline" className="text-xs capitalize">
                      {project.category}
                    </Badge>
                  </td>
                  <td className="py-4 px-4">
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        project.status === "PUBLISHED"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-slate-100 text-slate-600 border-slate-200"
                      }`}
                    >
                      {project.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {project.techStack.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded"
                        >
                          {t}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="text-[10px] text-slate-400">
                          +{project.techStack.length - 3}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-right">
                    <div className="flex items-center justify-end space-x-1">
                      <Link
                        href={`/projects/${project.slug}`}
                        target="_blank"
                        className={buttonVariants({
                          variant: "ghost",
                          size: "xs",
                          className: "text-slate-400 hover:text-slate-700",
                        })}
                        title="View Live"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href={`/admin/projects/${project.id}/edit`}
                        className={buttonVariants({
                          variant: "ghost",
                          size: "xs",
                          className: "text-slate-400 hover:text-blue-600",
                        })}
                        title="Edit Project"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </Link>
                      <DeleteProjectButton id={project.id} title={project.title} />
                    </div>
                  </td>
                </tr>
              ))}

              {projects.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    No projects found. Click &quot;Add Project&quot; to create your first case study.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

