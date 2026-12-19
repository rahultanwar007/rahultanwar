import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { SlidersHorizontal, Smartphone, Zap } from "lucide-react";
import { getProjects } from "@/lib/queries/site";
import { BRAND_NAME } from "@/lib/brand";
import {
  PUBLIC_PROJECT_FILTER_LABELS,
  formatPublicProject,
  type PublicProjectFilterKey,
} from "@/lib/content/projects";
import { ProjectCard } from "@/components/site/project-card";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { IconBadge } from "@/components/site/service-icon";
import { CtaStrip } from "@/components/site/cta-strip";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: `Projects & Client Work | ${BRAND_NAME}`,
  description:
    "Real business websites built to open instantly, look great on any screen, and turn visitors into WhatsApp enquiries.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/projects",
    siteName: BRAND_NAME,
    title: `Projects & Client Work | ${BRAND_NAME}`,
    description:
      "Real business websites built to open instantly, look great on any screen, and turn visitors into WhatsApp enquiries.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects & Client Work | ${BRAND_NAME}`,
    description:
      "Real business websites built to open instantly, look great on any screen, and turn visitors into WhatsApp enquiries.",
  },
};

const PROJECT_STANDARDS = [
  {
    icon: Zap,
    title: "Pages open instantly",
    description:
      "Loads fast on every phone so visitors stay and browse your offers.",
  },
  {
    icon: Smartphone,
    title: "Looks great on any screen",
    description:
      "Clean layouts and tap-friendly WhatsApp buttons on phones, tablets, and laptops.",
  },
  {
    icon: SlidersHorizontal,
    title: "Simple for you to update",
    description:
      "One simple place to manage everything without calling a developer.",
  },
] as const;

const FILTER_ORDER: readonly PublicProjectFilterKey[] = [
  "orders",
  "websites",
  "systems",
  "assistants",
];

export default function ProjectsPage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string }>;
}) {
  return (
    <div>
      {/* 1. Hero Header */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 md:pt-12 md:pb-12">
          <SectionHeader
            as="h1"
            eyebrow="Our Work"
            title="Selected Projects & Client Work"
            intro="See real websites built to load fast on every phone and bring in customer enquiries."
            action={
              <WhatsAppButton
                message="Hi, I saw your work and would like a website for my business."
                className="h-auto py-2.5 px-5 rounded-xl"
              />
            }
          />
        </div>
      </section>

      {/* 2. Projects Showcase */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <Suspense
            fallback={
              <div className="space-y-4 animate-pulse">
                <div className="h-72 bg-muted rounded-3xl" />
              </div>
            }
          >
            <ProjectsContent searchParams={searchParams} />
          </Suspense>
        </div>
      </section>

      {/* 3. What Every Website Includes */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <SectionHeader
            eyebrow="Built to Perform"
            title="What comes standard in every project"
            intro="Every website we launch is crafted for speed, clarity, and effortless daily updates."
            className="mb-8"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {PROJECT_STANDARDS.map(({ icon, title, description }, idx) => (
              <Reveal
                key={title}
                variant="up"
                delay={idx * 90}
                className="h-full"
              >
                <Card className="group h-full gap-0 ring-0 p-5 sm:p-6 rounded-2xl bento-card bento-card-interactive space-y-3">
                  <IconBadge icon={icon} size="lg" />
                  <h3 className="font-display text-lg font-bold text-foreground leading-snug">
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Closing WhatsApp CTA */}
      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <CtaStrip
            eyebrow="Ready When You Are"
            title="Want a website like this for your business?"
            description="Message us on WhatsApp and tell us what you want customers to do online."
            whatsappMessage="Hi, I saw your projects and would like a website for my business."
            primaryLabel="Chat on WhatsApp"
            showSecondaryCta={false}
            variant="dark"
          />
        </div>
      </section>
    </div>
  );
}

async function ProjectsContent({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const activeCategory = params?.category?.trim().toLowerCase() || "all";

  const allPublished = await getProjects();
  const annotated = allPublished.map((project) => ({
    project,
    display: formatPublicProject(project),
  }));

  const nonEmptyCategories = FILTER_ORDER.map((key) => ({
    value: key,
    label: PUBLIC_PROJECT_FILTER_LABELS[key],
    count: annotated.filter((item) => item.display.filterKey === key).length,
  })).filter((c) => c.count > 0);

  const filtered =
    activeCategory === "all"
      ? allPublished
      : annotated
          .filter(
            ({ project, display }) =>
              display.filterKey === activeCategory ||
              project.category.toLowerCase() === activeCategory
          )
          .map(({ project }) => project);

  const showFilterBar =
    nonEmptyCategories.length > 1 || activeCategory !== "all";

  return (
    <div className="space-y-6">
      {showFilterBar && (
        <nav
          aria-label="Filter projects by category"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 border-b border-border"
        >
          <Link
            href="/projects"
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-sm font-medium transition ${
              activeCategory === "all"
                ? "bg-primary text-primary-foreground"
                : "bento-card text-muted-foreground hover:text-foreground hover:border-primary/40"
            }`}
          >
            All Work{" "}
            <span className="font-mono text-sm opacity-75">
              ({allPublished.length})
            </span>
          </Link>

          {nonEmptyCategories.map((c) => {
            const isSelected = activeCategory === c.value;
            return (
              <Link
                key={c.value}
                href={`/projects?category=${c.value}`}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-sm font-medium transition ${
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "bento-card text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                {c.label}{" "}
                <span className="font-mono text-sm opacity-75">
                  ({c.count})
                </span>
              </Link>
            );
          })}
        </nav>
      )}

      {filtered.length === 1 ? (
        <Reveal variant="up">
          <ProjectCard project={filtered[0]} featuredLayout priority />
        </Reveal>
      ) : filtered.length > 1 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {filtered.map((project, index) => (
            <Reveal
              key={project.id}
              variant="up"
              delay={Math.min(index * 80, 240)}
              className="h-full"
            >
              <ProjectCard project={project} priority={index === 0} />
            </Reveal>
          ))}
        </div>
      ) : (
        <Card className="gap-3 ring-0 p-10 rounded-3xl bento-card text-center items-center">
          <p className="text-sm sm:text-base text-muted-foreground">
            No projects match that filter yet.
          </p>
          <Link
            href="/projects"
            className="inline-block text-sm font-semibold text-primary hover:underline"
          >
            See all projects →
          </Link>
        </Card>
      )}
    </div>
  );
}
