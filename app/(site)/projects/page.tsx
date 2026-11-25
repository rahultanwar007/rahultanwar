import { Suspense } from "react";
import Link from "next/link";
import { getProjects } from "@/lib/queries/site";
import { ProjectCard } from "@/components/site/project-card";
import { Card } from "@/components/ui/card";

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
            <div className="h-7 w-56 bg-muted rounded" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="h-60 bg-muted rounded-2xl" />
              <div className="h-60 bg-muted rounded-2xl" />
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
        <h1 className="font-display text-xl md:text-3xl font-extrabold text-foreground mb-1.5">
          Selected Projects &amp; Case Studies
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Filterable portfolio of shipped applications &amp; architecture breakdowns.
        </p>
      </div>

      {/* Category Pills with Live Counts */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-4 mb-1 border-b border-border">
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
                  ? "bg-primary text-primary-foreground"
                  : "bento-card text-muted-foreground hover:text-foreground hover:border-primary/40"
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
      <div
        className={
          filtered.length === 1
            ? "max-w-2xl mx-auto"
            : "grid grid-cols-1 md:grid-cols-2 gap-3.5 md:gap-6"
        }
      >
        {filtered.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            featuredLayout={filtered.length === 1}
          />
        ))}

        {filtered.length === 0 && (
          <Card className="col-span-full gap-2 ring-0 p-10 rounded-2xl bento-card text-center">
            <p className="text-xs text-muted-foreground">
              No projects found in this category.
            </p>
            <Link
              href="/projects"
              className="inline-block text-xs font-semibold text-primary hover:underline"
            >
              Show all projects →
            </Link>
          </Card>
        )}
      </div>
    </div>
  );
}
