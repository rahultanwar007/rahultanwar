"use client";

import { ViewTransition } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  BrowserFrame,
  PhoneFrame,
  cleanDisplayDomain,
  resolveProjectScreenshotSrc,
} from "@/components/site/device-frames";
import { SplitSection } from "@/components/site/split-section";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { formatPublicProject, getProjectTransitionName } from "@/lib/content/projects";

export interface ProjectCardData {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  techStack: string[];
  metrics?: string | null;
  liveUrl?: string | null;
  repoUrl?: string | null;
  featured?: boolean;
  screenshotCapturedAt?: Date | string | null;
  coverMedia?: {
    url: string;
    alt?: string | null;
  } | null;
  mobileCoverMedia?: {
    url: string;
    alt?: string | null;
  } | null;
}

export function ProjectScreenshotPreview({
  liveUrl,
  coverUrl,
  mobileCoverUrl,
  coverAlt,
  cacheVersion,
  eager = false,
  title,
}: {
  liveUrl?: string | null;
  coverUrl?: string | null;
  mobileCoverUrl?: string | null;
  coverAlt?: string | null;
  cacheVersion?: string | number | null;
  eager?: boolean;
  title: string;
}) {
  const desktopSrc = resolveProjectScreenshotSrc({
    coverUrl,
    mobileCoverUrl,
    liveUrl,
    viewport: "desktop",
    cacheVersion,
  });

  return (
    <BrowserFrame
      src={desktopSrc}
      alt={coverAlt || `${title} website screenshot`}
      liveUrl={liveUrl}
      cacheVersion={cacheVersion}
      priority={eager}
      fallbackTitle={title}
      fallbackSubtitle="Live client website"
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
    />
  );
}

export function ProjectCard({
  project,
  featuredLayout = false,
  priority = false,
}: {
  project: ProjectCardData;
  featuredLayout?: boolean;
  priority?: boolean;
}) {
  const display = formatPublicProject(project);
  const cacheVersion = project.screenshotCapturedAt
    ? new Date(project.screenshotCapturedAt).getTime()
    : null;

  if (featuredLayout) {
    const desktopSrc = resolveProjectScreenshotSrc({
      coverUrl: project.coverMedia?.url,
      mobileCoverUrl: project.mobileCoverMedia?.url,
      liveUrl: project.liveUrl,
      viewport: "desktop",
      cacheVersion,
    });
    const mobileSrc = resolveProjectScreenshotSrc({
      coverUrl: project.coverMedia?.url,
      mobileCoverUrl: project.mobileCoverMedia?.url,
      liveUrl: project.liveUrl,
      viewport: "mobile",
      cacheVersion,
    });

    return (
      <Card className="gap-0 ring-0 rounded-3xl bento-card p-5 sm:p-7 md:p-8">
        <SplitSection
          reverse
          visual={
            <div className="relative pb-4 sm:pb-10 sm:pr-10">
              <ViewTransition
                name={getProjectTransitionName(project.slug, "preview")}
                share="project-morph"
                default="none"
              >
                <BrowserFrame
                  src={desktopSrc}
                  alt={
                    project.coverMedia?.alt ||
                    `${display.title} desktop website preview`
                  }
                  liveUrl={project.liveUrl}
                  cacheVersion={cacheVersion}
                  priority={priority}
                  fallbackTitle={display.title}
                  fallbackSubtitle="Live client website"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </ViewTransition>
              <div className="hidden sm:block absolute -bottom-2 right-0 w-36 md:w-40">
                <PhoneFrame
                  src={mobileSrc}
                  alt={
                    project.mobileCoverMedia?.alt ||
                    `${display.title} mobile website preview`
                  }
                  liveUrl={project.liveUrl}
                  cacheVersion={cacheVersion}
                  fallbackTitle={display.title}
                  sizes="160px"
                  className="max-w-none shadow-2xl"
                />
              </div>
            </div>
          }
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="secondary"
              className="h-auto px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
            >
              {display.categoryLabel}
            </Badge>
            <Badge
              variant="outline"
              className="h-auto px-3 py-1 rounded-full border-border bg-secondary/50 text-foreground text-sm font-medium"
            >
              {display.highlightBadge}
            </Badge>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground leading-snug">
            <Link
              href={`/projects/${project.slug}`}
              transitionTypes={["nav-forward"]}
              className="hover:text-primary transition"
            >
              <ViewTransition
                name={getProjectTransitionName(project.slug, "title")}
                share="project-morph"
                default="none"
              >
                <span>{display.title}</span>
              </ViewTransition>
            </Link>
          </h2>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {display.cardDescription}
          </p>

          {display.highlights.length > 0 && (
            <ul className="space-y-2 pt-1">
              {display.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-foreground/85"
                >
                  <CheckCircle2
                    className="h-4 w-4 text-primary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <WhatsAppButton
              message={display.whatsappMessage}
              className="h-auto py-2.5 px-4 rounded-xl"
            />
            <Link
              href={`/projects/${project.slug}`}
              transitionTypes={["nav-forward"]}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline px-2 py-2"
            >
              <span>Read case study</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-secondary hover:bg-muted text-sm font-medium text-foreground transition"
              >
                <span>{cleanDisplayDomain(project.liveUrl)}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-primary"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        </SplitSection>
      </Card>
    );
  }

  return (
    <Card className="gap-0 ring-0 p-4 sm:p-5 rounded-2xl bento-card bento-card-interactive flex flex-col justify-between transition-all duration-200">
      <div>
        {/* Browser Mockup Visual Preview */}
        <div className="mb-4">
          <ViewTransition
            name={getProjectTransitionName(project.slug, "preview")}
            share="project-morph"
            default="none"
          >
            <ProjectScreenshotPreview
              liveUrl={project.liveUrl}
              coverUrl={project.coverMedia?.url}
              mobileCoverUrl={project.mobileCoverMedia?.url}
              coverAlt={project.coverMedia?.alt}
              cacheVersion={cacheVersion}
              eager={priority}
              title={display.title}
            />
          </ViewTransition>
        </div>

        {/* Plain-Language Category & Feature Highlight */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <Badge
            variant="secondary"
            className="h-auto px-2.5 py-0.5 rounded-md bg-secondary text-secondary-foreground text-sm font-medium"
          >
            {display.categoryLabel}
          </Badge>
          <Badge
            variant="outline"
            className="h-auto px-2.5 py-0.5 rounded-md bg-primary/10 text-primary border-primary/25 text-sm font-medium truncate max-w-full"
          >
            {display.highlightBadge}
          </Badge>
        </div>

        {/* Project Title */}
        <h3 className="font-display text-base sm:text-lg font-bold text-foreground mb-2 leading-snug">
          <Link
            href={`/projects/${project.slug}`}
            transitionTypes={["nav-forward"]}
            className="hover:text-primary transition"
          >
            <ViewTransition
              name={getProjectTransitionName(project.slug, "title")}
              share="project-morph"
              default="none"
            >
              <span>{display.title}</span>
            </ViewTransition>
          </Link>
        </h3>

        {/* Plain-Language Summary */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          {display.cardDescription}
        </p>
      </div>

      {/* Card Footer Actions */}
      <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
        <Link
          href={`/projects/${project.slug}`}
          transitionTypes={["nav-forward"]}
          className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1"
        >
          <span>Read case study</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-secondary hover:bg-muted text-foreground text-sm font-medium transition"
          >
            <span>{cleanDisplayDomain(project.liveUrl)}</span>
            <ArrowUpRight className="h-4 w-4 text-primary" aria-hidden="true" />
          </a>
        ) : (
          <WhatsAppButton
            variant="secondary"
            size="sm"
            message={display.whatsappMessage}
            className="h-auto py-1.5 px-3 rounded-lg"
          />
        )}
      </div>
    </Card>
  );
}
