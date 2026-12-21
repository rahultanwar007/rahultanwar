import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { cn } from "cn";
import { getProjectBySlug, getProjects } from "@/lib/queries/site";
import { BRAND_NAME, SITE_URL } from "@/lib/brand";
import {
  cleanProjectDomain,
  formatPublicProject,
  getProjectTransitionName,
  resolveProjectImageSrc,
} from "@/lib/content/projects";
import { optimizeScreenshotUrl } from "@/lib/screenshot";
import { ProjectJsonLd } from "@/components/site/json-ld";
import { ProjectArchitectureGallery } from "@/components/site/project-architecture-gallery";
import { BrowserFrame } from "@/components/site/device-frames";
import { IconBadge } from "@/components/site/service-icon";
import { SectionHeader } from "@/components/site/section-header";
import { IllustrationCard, SplitSection } from "@/components/site/split-section";
import { CtaStrip } from "@/components/site/cta-strip";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

const HIGHLIGHT_ICONS = [Sparkles, MessageCircle, SlidersHorizontal] as const;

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

  const display = formatPublicProject(project);

  return {
    title: `${display.seoTitle} | ${BRAND_NAME}`,
    description: display.seoDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: display.title,
      description: display.heroSummary,
      url: `/projects/${project.slug}`,
      siteName: BRAND_NAME,
      locale: "en_US",
      type: "article",
      ...(project.coverMedia?.url
        ? {
            images: [
              {
                url: project.coverMedia.url,
                alt: project.coverMedia.alt || display.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: display.title,
      description: display.heroSummary,
      ...(project.coverMedia?.url ? { images: [project.coverMedia.url] } : {}),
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

  const display = formatPublicProject(project);
  const projectUrl = `${SITE_URL}/projects/${project.slug}`;
  const cacheVersion = project.screenshotCapturedAt
    ? new Date(project.screenshotCapturedAt).getTime()
    : null;

  const desktopSrc = resolveProjectImageSrc({
    coverUrl: project.coverMedia?.url,
    mobileCoverUrl: project.mobileCoverMedia?.url,
    liveUrl: project.liveUrl,
    viewport: "desktop",
    cacheVersion,
  });

  const mobileSrc = resolveProjectImageSrc({
    coverUrl: project.coverMedia?.url,
    mobileCoverUrl: project.mobileCoverMedia?.url,
    liveUrl: project.liveUrl,
    viewport: "mobile",
    cacheVersion,
  });

  const galleryImages = (project.images || []).map(({ media }) => ({
    id: media.id,
    url: optimizeScreenshotUrl(media.url, "desktop"),
    alt: media.alt,
  }));

  const extraGalleryImages = galleryImages.slice(display.storySections.length);

  return (
    <article>
      <ProjectJsonLd
        title={display.title}
        description={display.heroSummary}
        url={projectUrl}
      />

      {/* 1. Case Study Hero & Live Device Previews */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 md:pt-12 md:pb-14 space-y-6">
          <Link
            href="/projects"
            transitionTypes={["nav-back"]}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>See all projects</span>
          </Link>

          <div className="space-y-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="h-auto px-3 py-1 rounded-full bg-primary/10 border-primary/25 text-primary text-sm font-medium"
              >
                {display.categoryLabel}
              </Badge>
              <Badge
                variant="secondary"
                className="h-auto px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium"
              >
                {display.highlightBadge}
              </Badge>
            </div>

            <ViewTransition
              name={getProjectTransitionName(project.slug, "title")}
              share="project-morph"
              default="none"
            >
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-foreground">
                {display.title}
              </h1>
            </ViewTransition>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              {display.heroSummary}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <WhatsAppButton
                size="lg"
                message={display.whatsappMessage}
                className="h-auto py-3 px-6 rounded-xl shadow-lg shadow-primary/15"
              />
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-auto py-3 px-5 rounded-xl bento-card bento-card-interactive text-foreground text-sm font-semibold gap-1.5"
                  )}
                >
                  <span>Visit {cleanProjectDomain(project.liveUrl)}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <Link
                  href="/projects"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-auto py-3 px-5 rounded-xl bento-card bento-card-interactive text-foreground text-sm font-semibold gap-1.5"
                  )}
                >
                  <span>See our work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>

          {/* Honest Client-Facing Highlights */}
          {display.highlights.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {display.highlights.map((highlight, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <Card
                    key={highlight}
                    className="gap-0 ring-0 p-4 rounded-2xl bento-card flex flex-row items-center gap-3"
                  >
                    <IconBadge icon={Icon} size="md" />
                    <span className="text-sm font-medium text-foreground leading-snug">
                      {highlight}
                    </span>
                  </Card>
                );
              })}
            </div>
          )}

          {/* Real Desktop & Phone Previews (Hero image uses priority) */}
          <div className="pt-2">
            <ProjectArchitectureGallery
              title={display.title}
              liveUrl={project.liveUrl}
              desktopSrc={desktopSrc}
              mobileSrc={mobileSrc}
              coverAlt={project.coverMedia?.alt}
              mobileCoverAlt={project.mobileCoverMedia?.alt}
              cacheVersion={cacheVersion}
              galleryImages={galleryImages}
              priority
              transitionName={getProjectTransitionName(project.slug, "preview")}
            />
          </div>
        </div>
      </section>

      {/* 2. Visual Project Story (Alternating Split Cards) */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14 space-y-6 md:space-y-8">
          <SectionHeader
            eyebrow="Project Story"
            title="How the website helps customers buy"
            intro="A clear path from choosing custom options to sending a ready-to-confirm WhatsApp order."
          />

          <div className="space-y-6 md:space-y-8">
            {display.storySections.map((section, index) => {
              const uploadedScreen = galleryImages[index];

              return (
                <Card
                  key={section.heading}
                  className="gap-0 ring-0 rounded-3xl bento-card p-5 sm:p-7 md:p-8"
                >
                  <SplitSection
                    reverse={index % 2 === 1}
                    visual={
                      uploadedScreen ? (
                        <BrowserFrame
                          src={uploadedScreen.url}
                          alt={
                            uploadedScreen.alt ||
                            `${display.title} screen ${index + 1}`
                          }
                          liveUrl={project.liveUrl}
                          showVisitBadge={false}
                          fallbackTitle={display.title}
                          fallbackSubtitle="Project screenshot"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                      ) : (
                        <IllustrationCard
                          src={section.illustration}
                          alt={section.illustrationAlt}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                      )
                    }
                  >
                    <div className="font-mono text-sm uppercase tracking-widest text-primary">
                      {section.step}
                    </div>

                    <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground leading-snug">
                      {section.heading}
                    </h2>

                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {section.body}
                    </p>

                    {section.bullets.length > 0 && (
                      <ul className="space-y-2 pt-1">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm text-foreground/85"
                          >
                            <CheckCircle2
                              className="h-4 w-4 text-primary shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </SplitSection>
                </Card>
              );
            })}
          </div>

          {/* Any Additional Uploaded Gallery Screenshots */}
          {extraGalleryImages.length > 0 && (
            <div className="space-y-4 pt-4">
              <SectionHeader
                eyebrow="More Screens"
                title="Additional views from the live site"
                intro="Explore extra screens from the customer journey and editing area."
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {extraGalleryImages.map((img, idx) => (
                  <BrowserFrame
                    key={img.id || idx}
                    src={img.url}
                    alt={img.alt || `${display.title} extra screen ${idx + 1}`}
                    liveUrl={project.liveUrl}
                    showVisitBadge={false}
                    fallbackTitle={display.title}
                    fallbackSubtitle="Project screenshot"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Collapsed Tech Details & Built With Strip */}
      {project.techStack.length > 0 && (
        <section className="border-b border-border">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
            <details className="group rounded-2xl bento-card p-4 sm:p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-muted-foreground hover:text-foreground transition">
                <span>Tech details</span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="pt-3 mt-3 border-t border-border flex flex-wrap items-center gap-2">
                <span className="text-sm text-muted-foreground mr-1">
                  Built with:
                </span>
                {project.techStack.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="h-auto px-2.5 py-1 rounded-lg bg-secondary font-mono text-sm font-normal text-secondary-foreground"
                  >
                    {tech}
                  </Badge>
                ))}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline ml-auto"
                  >
                    <span>Source repository</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </details>
          </div>
        </section>
      )}

      {/* 4. Closing WhatsApp CTA */}
      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <CtaStrip
            eyebrow="Like What You See?"
            title="Want a website like this for your business?"
            description="Send a quick message on WhatsApp and tell us what you want customers to do."
            whatsappMessage={display.whatsappMessage}
            primaryLabel="Chat on WhatsApp"
            showSecondaryCta
            secondaryLabel="See our work"
            secondaryHref="/projects"
            variant="dark"
          />
        </div>
      </section>
    </article>
  );
}
