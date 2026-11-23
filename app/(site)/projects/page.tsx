import { Suspense } from "react";
import Link from "next/link";
import { getProjects } from "@/lib/queries/site";
import {
  ProjectDiagram,
  getProjectAccent,
} from "@/components/site/project-diagram";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "Projects & Case Studies | Rahul Tanwar",
  description:
    "Filterable portfolio of shipped web platforms, e-commerce storefronts, authentication systems, and full-stack architecture breakdowns.",
};

export default function ProjectsPage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string }>;
}) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-6 md:py-12">
      <Suspense
        fallback={
          <div className="space-y-4 animate-pulse">
            <div className="h-7 w-56 bg-zinc-200 dark:bg-white/10 rounded" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="h-60 bg-zinc-200 dark:bg-white/10 rounded-2xl" />
              <div className="h-60 bg-zinc-200 dark:bg-white/10 rounded-2xl" />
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

  const allPublished = await getProjects();
  const filtered =
    activeCategory === "all"
      ? allPublished
      : await getProjects(activeCategory);

  const categories = [
    {
      label: "All Projects",
      value: "all",
      count: allPublished.length,
    },
    {
      label: "Full-Stack",
      value: "fullstack",
      count: allPublished.filter((p) =>
        p.category.toLowerCase().includes("full")
      ).length,
    },
    {
      label: "Backend & API",
      value: "backend",
      count: allPublished.filter(
        (p) =>
          p.category.toLowerCase().includes("backend") ||
          p.category.toLowerCase().includes("api")
      ).length,
    },
    {
      label: "AI & ML",
      value: "ai",
      count: allPublished.filter((p) =>
        p.category.toLowerCase().includes("ai")
      ).length,
    },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-xl md:text-3xl font-extrabold text-zinc-900 dark:text-white mb-1.5">
          Selected Projects &amp; Case Studies
        </h1>
        <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
          Filterable portfolio of shipped applications &amp; architecture breakdowns.
        </p>
      </div>

      {/* Category Pills with Live Counts */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-4 mb-1 border-b border-zinc-200/70 dark:border-white/[0.07]">
        {categories.map((c) => {
          const isSelected = activeCategory.toLowerCase() === c.value;
          return (
            <Link
              key={c.value}
              href={
                c.value === "all"
                  ? "/projects"
                  : `/projects?category=${c.value}`
              }
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                isSelected
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
                  : "bento-card text-zinc-600 dark:text-zinc-300 hover:border-indigo-500/40"
              }`}
            >
              {c.label}{" "}
              <span className="font-mono text-[10px] opacity-70">
                ({c.count})
              </span>
            </Link>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 md:gap-6">
        {filtered.map((project) => {
          const accent = getProjectAccent(project.category, project.slug);
          const metricLabel = project.metrics
            ? project.metrics.split("·")[0].trim()
            : "Production";
          return (
            <Card
              key={project.id}
              className="gap-0 ring-0 p-4 sm:p-5 rounded-2xl bento-card bento-card-interactive flex flex-col justify-between"
            >
              <div>
                <div className="mb-3.5">
                  <ProjectDiagram
                    accent={accent}
                    title={project.title}
                    centerMetric={metricLabel.slice(0, 14)}
                    heightClass="h-24 sm:h-28"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 mb-2">
                  <Badge
                    variant="secondary"
                    className="h-auto px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.07] text-zinc-700 dark:text-zinc-300 text-[10.5px] font-medium"
                  >
                    {project.category}
                  </Badge>
                  {project.metrics && (
                    <Badge
                      variant="outline"
                      className="h-auto px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25 font-mono text-[10px] font-semibold"
                    >
                      {metricLabel}
                    </Badge>
                  )}
                </div>

                <h2 className="font-display text-[15px] font-bold text-zinc-900 dark:text-white mb-1">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:text-indigo-500 dark:hover:text-indigo-400 transition"
                  >
                    {project.title}
                  </Link>
                </h2>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-3">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {project.techStack.map((t) => (
                    <Badge
                      key={t}
                      variant="outline"
                      className="h-auto px-2 py-0.5 rounded bg-zinc-100/80 dark:bg-white/[0.05] border-zinc-200/70 dark:border-white/[0.06] font-mono text-[10px] font-normal text-zinc-700 dark:text-zinc-300"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="pt-2.5 border-t border-zinc-100 dark:border-white/[0.07] flex items-center justify-between">
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                >
                  <span>Inspect Case Study</span>
                  <span>→</span>
                </Link>

                <div className="flex items-center gap-1.5">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="GitHub Repository"
                      className="p-1.5 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition"
                    >
                      <svg
                        className="w-3.5 h-3.5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.43 9.63 8.2 11.19.6.11.82-.26.82-.57v-2.02c-3.34.72-4.04-1.58-4.04-1.58-.55-1.36-1.33-1.72-1.33-1.72-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.22 1.84 1.22 1.07 1.81 2.81 1.29 3.5.98.11-.76.42-1.29.76-1.58-2.67-.3-5.47-1.31-5.47-5.85 0-1.29.47-2.35 1.24-3.18-.12-.3-.54-1.51.12-3.14 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 6 0c2.29-1.53 3.3-1.21 3.3-1.21.66 1.63.24 2.84.12 3.14.77.83 1.24 1.89 1.24 3.18 0 4.55-2.81 5.55-5.48 5.84.43.37.81 1.09.81 2.2v3.26c0 .31.22.68.82.57C20.57 21.92 24 17.5 24 12.29 24 5.78 18.63.5 12 .5z" />
                      </svg>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Live Application"
                      className="p-1.5 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition"
                    >
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M14 5h5v5m0-5L10 14M19 14v5H5V5h5"
                        />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </Card>
          );
        })}

        {filtered.length === 0 && (
          <Card className="col-span-full gap-2 ring-0 p-10 rounded-2xl bento-card text-center">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              No projects found in this category.
            </p>
            <Link
              href="/projects"
              className="inline-block text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Show all projects →
            </Link>
          </Card>
        )}
      </div>
    </div>
  );
}
