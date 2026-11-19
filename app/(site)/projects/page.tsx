import { Suspense } from "react";
import Link from "next/link";
import { getProjects } from "@/lib/queries/site";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, ExternalLink, Terminal } from "lucide-react";

export const metadata = {
  title: "Projects | Rahul Tanwar — Full-Stack Engineer",
  description:
    "Explore case studies and web applications built by Rahul Tanwar, featuring SaaS platforms, full-stack MVPs, and frontend engineering.",
};

export default function ProjectsPage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string }>;
}) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12">
      <Suspense
        fallback={
          <div className="space-y-8 animate-pulse">
            <div className="h-10 w-64 bg-slate-200 rounded" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="h-64 bg-slate-200 rounded-2xl" />
              <div className="h-64 bg-slate-200 rounded-2xl" />
            </div>
          </div>
        }
      >
        <ProjectsContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function ProjectsContent({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const activeCategory = params?.category || "all";
  const projects = await getProjects(activeCategory);

  const categories = [
    { label: "All Projects", value: "all" },
    { label: "Full-Stack", value: "fullstack" },
    { label: "Backend & API", value: "backend" },
    { label: "AI & ML", value: "ai" },
  ];

  return (
    <div className="space-y-12">
      <div className="max-w-2xl space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Selected Projects & Case Studies
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          A showcase of full-stack web applications, startup MVPs, and production systems designed for speed, scalability, and intuitive UX.
        </p>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-2">
          {categories.map((c) => {
            const isSelected = activeCategory === c.value;
            return (
              <Link
                key={c.value}
                href={c.value === "all" ? "/projects" : `/projects?category=${c.value}`}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  isSelected
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {c.label}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md hover:border-slate-300 transition-all"
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <Badge
                variant="outline"
                className="bg-slate-50 text-slate-600 border-slate-200 uppercase text-[10px] tracking-wider"
              >
                {project.category}
              </Badge>
              {project.metrics && (
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                  {project.metrics}
                </span>
              )}
            </div>

            <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </h2>

            <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">
              {project.summary}
            </p>

            <div className="flex flex-wrap gap-1.5 my-4">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-sm">
              <Link
                href={`/projects/${project.slug}`}
                className="font-medium text-slate-900 hover:text-blue-600 flex items-center"
              >
                <span>Read Case Study</span>
                <ChevronRight className="ml-1 h-3.5 w-3.5" />
              </Link>

              <div className="flex items-center space-x-3 text-slate-500">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-slate-900 flex items-center text-xs"
                  >
                    <Terminal className="mr-1 h-3.5 w-3.5" />
                    Source
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-600 flex items-center text-xs font-medium"
                  >
                    <ExternalLink className="mr-1 h-3.5 w-3.5" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
