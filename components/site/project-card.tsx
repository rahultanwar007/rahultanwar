"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ExternalLink, Lock, Globe, ArrowUpRight } from "lucide-react";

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
  coverMedia?: {
    url: string;
    alt?: string | null;
  } | null;
}

function cleanDomain(url?: string | null): string {
  if (!url) return "preview.local";
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/^www\./, "");
  }
}

export function ProjectScreenshotPreview({
  liveUrl,
  coverUrl,
  title,
}: {
  liveUrl?: string | null;
  coverUrl?: string | null;
  title: string;
}) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [errorCount, setErrorCount] = useState(0);

  const domain = cleanDomain(liveUrl);

  // Resolution priority:
  // 1. Explicit Cover Media URL (Cloudinary / S3)
  // 2. Primary Screenshot: Microlink API screenshot embed
  // 3. Fallback Screenshot: WordPress mshots API
  let imageSrc: string | null = null;
  if (coverUrl) {
    imageSrc = coverUrl;
  } else if (liveUrl) {
    if (errorCount === 0) {
      imageSrc = `https://api.microlink.io/?url=${encodeURIComponent(
        liveUrl
      )}&screenshot=true&meta=false&embed=screenshot.url`;
    } else if (errorCount === 1) {
      imageSrc = `https://s0.wp.com/mshots/v1/${encodeURIComponent(
        liveUrl
      )}?w=1280`;
    }
  }

  return (
    <div className="group/browser relative w-full rounded-xl overflow-hidden border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-md">
      {/* Browser Chrome Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-secondary/50 select-none">
        {/* Window Traffic Lights */}
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/80 dark:bg-red-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80 dark:bg-amber-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80 dark:bg-emerald-500/70" />
        </div>

        {/* Browser Address Bar Pill */}
        <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-background/80 border border-border text-[10.5px] font-mono text-muted-foreground max-w-[200px] sm:max-w-xs truncate">
          <Lock className="w-2.5 h-2.5 text-primary shrink-0" />
          <span className="truncate">{domain}</span>
        </div>

        {/* Status / Link Icon */}
        <div className="flex items-center gap-1 text-muted-foreground">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${domain} in new tab`}
              className="p-1 rounded hover:text-primary transition"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink className="w-3 h-3" />
            </a>
          ) : (
            <Globe className="w-3 h-3 opacity-60" />
          )}
        </div>
      </div>

      {/* Screenshot & Viewport Container with strict 16:10 aspect ratio */}
      <div className="relative w-full aspect-[16/10] bg-background overflow-hidden flex items-center justify-center">
        {/* Loading Skeleton */}
        {!imageLoaded && imageSrc && (
          <div className="absolute inset-0 bg-muted/50 animate-pulse flex flex-col items-center justify-center gap-2 z-0">
            <Globe className="w-6 h-6 text-muted-foreground/40 animate-spin" />
            <span className="text-[10px] font-mono text-muted-foreground/60">
              Capturing live viewport...
            </span>
          </div>
        )}

        {/* Live Screenshot or Uploaded Image */}
        {imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageSrc}
            alt={`${title} live website screenshot`}
            loading="lazy"
            onLoad={() => setImageLoaded(true)}
            onError={() => {
              setErrorCount((c) => c + 1);
              if (errorCount >= 2) setImageLoaded(true);
            }}
            className={`w-full h-full object-cover object-top transition-all duration-500 ease-out group-hover/browser:scale-[1.03] ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        ) : (
          /* Graceful Fallback if no URL and no Image */
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-secondary/30">
            <Globe className="w-8 h-8 text-primary/40 mb-2" />
            <div className="font-display text-xs font-semibold text-foreground">
              {title}
            </div>
            <div className="text-[11px] text-muted-foreground mt-0.5">
              Production Architecture &amp; System Case Study
            </div>
          </div>
        )}

        {/* Interactive Hover Badge for Live Sites */}
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 right-3 z-10 hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background/90 hover:bg-background text-foreground text-xs font-semibold shadow-lg border border-border backdrop-blur-md opacity-0 group-hover/browser:opacity-100 transition-all duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <span>Visit Live Site</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-primary" />
          </a>
        )}
      </div>
    </div>
  );
}

export function ProjectCard({
  project,
  featuredLayout = false,
}: {
  project: ProjectCardData;
  featuredLayout?: boolean;
}) {
  const metricLabel = project.metrics
    ? project.metrics.split("·")[0].trim()
    : "Live Production";

  return (
    <Card
      className={`gap-0 ring-0 p-4 sm:p-5 rounded-2xl bento-card bento-card-interactive flex flex-col justify-between transition-all duration-200 ${
        featuredLayout ? "md:p-6" : ""
      }`}
    >
      <div>
        {/* Browser Mockup Visual Preview */}
        <div className="mb-4">
          <ProjectScreenshotPreview
            liveUrl={project.liveUrl}
            coverUrl={project.coverMedia?.url}
            title={project.title}
          />
        </div>

        {/* Badges: Category & Metrics */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <Badge
            variant="secondary"
            className="h-auto px-2.5 py-0.5 rounded-md bg-secondary text-secondary-foreground text-[10.5px] font-medium"
          >
            {project.category}
          </Badge>
          {project.metrics && (
            <Badge
              variant="outline"
              className="h-auto px-2.5 py-0.5 rounded-md bg-primary/10 text-primary border-primary/25 font-mono text-[10px] font-semibold truncate"
            >
              {metricLabel}
            </Badge>
          )}
        </div>

        {/* Project Title */}
        <h3 className="font-display text-base sm:text-lg font-bold text-foreground mb-2 leading-snug">
          <Link
            href={`/projects/${project.slug}`}
            className="hover:text-primary transition"
          >
            {project.title}
          </Link>
        </h3>

        {/* Project Summary */}
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
          {project.summary}
        </p>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.techStack.map((t) => (
            <Badge
              key={t}
              variant="outline"
              className="h-auto px-2 py-0.5 rounded bg-secondary/60 border-border font-mono text-[10px] font-normal text-foreground/80"
            >
              {t}
            </Badge>
          ))}
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
        <Link
          href={`/projects/${project.slug}`}
          className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
        >
          <span>Inspect Case Study</span>
          <span>→</span>
        </Link>

        <div className="flex items-center gap-2">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub Repository"
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.43 9.63 8.2 11.19.6.11.82-.26.82-.57v-2.02c-3.34.72-4.04-1.58-4.04-1.58-.55-1.36-1.33-1.72-1.33-1.72-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.22 1.84 1.22 1.84 1.22 1.07 1.81 2.81 1.29 3.5.98.11-.76.42-1.29.76-1.58-2.67-.3-5.47-1.31-5.47-5.85 0-1.29.47-2.35 1.24-3.18-.12-.3-.54-1.51.12-3.14 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 6 0c2.29-1.53 3.3-1.21 3.3-1.21.66 1.63.24 2.84.12 3.14.77.83 1.24 1.89 1.24 3.18 0 4.55-2.81 5.55-5.48 5.84.43.37.81 1.09.81 2.2v3.26c0 .31.22.68.82.57C20.57 21.92 24 17.5 24 12.29 24 5.78 18.63.5 12 .5z" />
              </svg>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-secondary hover:bg-muted text-foreground text-[11px] font-medium transition"
            >
              <span>thevowatelier.in</span>
              <ArrowUpRight className="w-3 h-3 text-primary" />
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}
