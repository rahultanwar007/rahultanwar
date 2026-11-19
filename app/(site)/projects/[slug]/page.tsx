import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectBySlug, getProjects } from "@/lib/queries/site";
import { ProjectJsonLd } from "@/components/site/json-ld";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  ArrowLeft,
  ExternalLink,
  Terminal,
  ChevronRight,
} from "lucide-react";

export async function generateStaticParams() {
  try {
    const projects = await getProjects();
    if (projects.length > 0) {
      return projects.map((p) => ({ slug: p.slug }));
    }
  } catch {
    // DB connection offline during build
  }
  return [{ slug: "flowmetrics-saas-analytics" }];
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

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12">
      <ProjectJsonLd
        title={project.title}
        description={project.summary}
        url={`https://rahultanwar.dev/projects/${project.slug}`}
      />

      {/* Back link */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="mr-1.5 h-3.5 w-3.5" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Header */}
      <header className="space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className="bg-blue-50 text-blue-700 border-blue-200 uppercase text-[10px] tracking-wider"
          >
            {project.category}
          </Badge>
          {project.metrics && (
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
              {project.metrics}
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          {project.title}
        </h1>

        <p className="text-lg text-slate-600 leading-relaxed font-normal">
          {project.summary}
        </p>

        {/* Links & Stack */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({
                className: "bg-blue-600 hover:bg-blue-700 text-white flex items-center",
              })}
            >
              <span>Visit Live Application</span>
              <ExternalLink className="ml-1.5 h-4 w-4" />
            </a>
          )}

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({
                variant: "outline",
                className:
                  "border-slate-300 text-slate-700 hover:bg-slate-50 flex items-center",
              })}
            >
              <Terminal className="mr-1.5 h-4 w-4" />
              <span>Source Code</span>
            </a>
          )}
        </div>

        {/* Tech Stack Pills */}
        <div className="pt-4 border-t border-slate-100">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Technologies Used
          </div>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-lg font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Case Study Content */}
      {project.content && (
        <section
          className="prose prose-slate max-w-none pt-8 border-t border-slate-200 prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-600 prose-p:leading-relaxed prose-a:text-blue-600 prose-code:text-slate-800"
          dangerouslySetInnerHTML={{ __html: project.content }}
        />
      )}

      {/* Gallery Images if present */}
      {project.images && project.images.length > 0 && (
        <section className="space-y-6 pt-10 border-t border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900">Project Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.images.map(({ media }, idx) => (
              <div
                key={media.id || idx}
                className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={media.url}
                  alt={media.alt || project.title}
                  className="w-full h-auto object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA Footer */}
      <footer className="rounded-2xl border border-slate-200 bg-slate-50 p-8 sm:p-10 text-center space-y-4 mt-16">
        <h3 className="text-xl font-bold text-slate-900">
          Interested in building a similar solution?
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Let&apos;s discuss your application requirements, timeline, and architectural roadmap.
        </p>
        <Link
          href="/contact"
          className={buttonVariants({
            className: "bg-blue-600 hover:bg-blue-700 text-white flex items-center mx-auto w-fit",
          })}
        >
          <span>Schedule a Discussion</span>
          <ChevronRight className="ml-1 h-4 w-4" />
        </Link>
      </footer>
    </article>
  );
}
