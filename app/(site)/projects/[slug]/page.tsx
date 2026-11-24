import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectBySlug, getProjects } from "@/lib/queries/site";
import { ProjectJsonLd } from "@/components/site/json-ld";
import { ProjectArchitectureGallery } from "@/components/site/project-architecture-gallery";
import { getProjectAccent } from "@/components/site/project-diagram";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

export async function generateStaticParams() {
  try {
    const projects = await getProjects();
    if (projects.length > 0) {
      return projects.map((p) => ({ slug: p.slug }));
    }
  } catch {
    // DB connection offline during build
  }
  return [{ slug: "the-vow-atelier-ecommerce-cms" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.seoTitle || project.title} | Rahul Tanwar`,
    description: project.seoDescription || project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
  };
}

function splitCaseStudySections(
  html: string
): { heading: string; bodyHtml: string }[] {
  const sections: { heading: string; bodyHtml: string }[] = [];
  const regex = /<h2[^>]*>([\s\S]*?)<\/h2>([\s\S]*?)(?=<h2[^>]*>|$)/gi;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(html)) !== null) {
    const heading = match[1].replace(/<[^>]+>/g, "").trim();
    const bodyHtml = match[2].trim();
    if (heading && bodyHtml) {
      sections.push({ heading, bodyHtml });
    }
  }

  return sections;
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tnwr.in";
  const projectUrl = `${baseUrl}/projects/${project.slug}`;
  const accent = getProjectAccent(project.category, project.slug);
  const metricParts = project.metrics ? project.metrics.split("·") : [];
  const primaryMetric = metricParts[0]?.trim() || "Production Ready";
  const secondaryMetric = metricParts[1]?.trim() || "Full-Stack";
  const parsedSections = project.content
    ? splitCaseStudySections(project.content)
    : [];

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-6 md:py-12">
      <ProjectJsonLd
        title={project.title}
        description={project.summary}
        url={projectUrl}
      />

      {/* Desktop Back Link */}
      <Link
        href="/projects"
        className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground mb-6 transition"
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
            d="M19 12H5m7-7l-7 7 7 7"
          />
        </svg>
        <span>Back to Projects Directory</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Main Editorial Column */}
        <div className="lg:col-span-8">
          <div className="mb-3">
            <Badge
              variant="outline"
              className="h-auto px-2.5 py-0.5 rounded-md bg-primary/10 border-primary/25 text-primary text-[11px] font-medium"
            >
              {project.category}
            </Badge>
          </div>

          <h1 className="font-display text-xl md:text-3xl font-extrabold text-foreground leading-tight mb-3">
            {project.title}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
            {project.summary}
          </p>

          {/* Interactive Gallery Switcher */}
          <div className="mb-6">
            <ProjectArchitectureGallery
              accent={accent}
              title={project.title}
              metrics={project.metrics}
            />
          </div>

          {/* Case Study Breakdown */}
          {parsedSections.length > 0 ? (
            <div className="space-y-4">
              {parsedSections.map((sec) => (
                <Card
                  key={sec.heading}
                  className="gap-0 ring-0 p-4 sm:p-5 rounded-2xl bento-card"
                >
                  <h2 className="font-display text-sm font-bold text-foreground mb-1.5">
                    {sec.heading}
                  </h2>
                  <div
                    className="text-xs sm:text-sm leading-relaxed text-foreground/85 prose prose-sm prose-stone dark:prose-invert max-w-none prose-p:my-1"
                    dangerouslySetInnerHTML={{ __html: sec.bodyHtml }}
                  />
                </Card>
              ))}
            </div>
          ) : (
            project.content && (
              <Card className="gap-0 ring-0 p-4 sm:p-5 rounded-2xl bento-card">
                <section
                  className="prose prose-sm prose-stone dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: project.content }}
                />
              </Card>
            )
          )}

          {/* Uploaded Project Gallery Images */}
          {project.images && project.images.length > 0 && (
            <section className="space-y-3 pt-6">
              <div className="font-mono text-[10.5px] uppercase tracking-wider text-muted-foreground">
                Project Gallery
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {project.images.map(({ media }, idx) => (
                  <Card
                    key={media.id || idx}
                    className="gap-0 ring-0 p-0 overflow-hidden rounded-2xl bento-card"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={media.url}
                      alt={media.alt || project.title}
                      className="w-full h-auto object-cover"
                    />
                  </Card>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sticky Metadata & Action Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 lg:gap-3">
            <Card className="gap-0 ring-0 p-3.5 rounded-2xl bg-primary/10 border border-primary/25">
              <div className="font-mono text-[10px] uppercase text-primary">
                Key Highlight
              </div>
              <div className="font-mono text-base font-bold text-primary mt-0.5">
                {primaryMetric}
              </div>
            </Card>
            <Card className="gap-0 ring-0 p-3.5 rounded-2xl bento-card">
              <div className="font-mono text-[10px] uppercase text-muted-foreground">
                Architecture
              </div>
              <div className="font-mono text-base font-bold text-foreground mt-0.5">
                {secondaryMetric}
              </div>
            </Card>
          </div>

          <Card className="gap-0 ring-0 p-4 rounded-2xl bento-card">
            <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-2.5">
              Tech Stack
            </div>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.techStack.map((t) => (
                <Badge
                  key={t}
                  variant="secondary"
                  className="h-auto px-2.5 py-1 rounded-lg bg-secondary font-mono text-[11px] font-normal text-secondary-foreground"
                >
                  {t}
                </Badge>
              ))}
            </div>

            {(project.liveUrl || project.repoUrl) && (
              <div className="space-y-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ size: "default" }),
                      "w-full h-10 py-2.5 px-3 rounded-xl bg-primary text-primary-foreground text-xs font-semibold gap-1.5 hover:opacity-95 transition"
                    )}
                  >
                    <span>Live Application</span>
                    <span>↗</span>
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "default" }),
                      "w-full h-10 py-2.5 px-3 rounded-xl bento-card bento-card-interactive text-xs font-medium text-foreground gap-1.5"
                    )}
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.43 9.63 8.2 11.19.6.11.82-.26.82-.57v-2.02c-3.34.72-4.04-1.58-4.04-1.58-.55-1.36-1.33-1.72-1.33-1.72-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.22 1.84 1.22 1.07 1.81 2.81 1.29 3.5.98.11-.76.42-1.29.76-1.58-2.67-.3-5.47-1.31-5.47-5.85 0-1.29.47-2.35 1.24-3.18-.12-.3-.54-1.51.12-3.14 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 6 0c2.29-1.53 3.3-1.21 3.3-1.21.66 1.63.24 2.84.12 3.14.77.83 1.24 1.89 1.24 3.18 0 4.55-2.81 5.55-5.48 5.84.43.37.81 1.09.81 2.2v3.26c0 .31.22.68.82.57C20.57 21.92 24 17.5 24 12.29 24 5.78 18.63.5 12 .5z" />
                    </svg>
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            )}
          </Card>

            <div className="p-4 rounded-2xl bg-gradient-to-br from-[var(--theme-dark-surface)] to-[color-mix(in_srgb,var(--theme-dark-accent)_16%,var(--theme-dark-surface))] text-[var(--theme-dark-fg)] border border-[var(--theme-dark-border)] text-center shadow-lg">
              <div className="font-display text-sm font-bold mb-1">
                Have a similar project in mind?
              </div>
                <p className="text-[11.5px] text-[var(--theme-dark-fg)]/70 mb-3">
                  Let&apos;s plan and build your product together.
                </p>
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ size: "default" }),
                "w-full h-10 py-2.5 rounded-xl bg-[var(--theme-dark-accent)] text-[var(--theme-dark-bg)] text-xs font-semibold hover:opacity-90 transition"
                  )}
                >
                  Schedule a Discussion →
                </Link>
            </div>
        </aside>
      </div>
    </article>
  );
}
