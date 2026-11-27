"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { optimizeScreenshotUrl } from "@/lib/screenshot";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  ExternalLink,
  Lock,
  Globe,
  ArrowUpRight,
  Smartphone,
} from "lucide-react";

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
  mobileCoverUrl,
  cacheVersion,
  eager = false,
  title,
}: {
  liveUrl?: string | null;
  coverUrl?: string | null;
  mobileCoverUrl?: string | null;
  cacheVersion?: string | number | null;
  eager?: boolean;
  title: string;
}) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const domain = cleanDomain(liveUrl);
  const versionParam = cacheVersion ? `&v=${cacheVersion}` : "";

  // Desktop image resolution:
  // 1. Persisted desktop Cover Media (Cloudinary CDN, WebP/AVIF optimized)
  // 2. Redis + Edge-cached /api/screenshot desktop endpoint
  const desktopSrc = coverUrl
    ? optimizeScreenshotUrl(coverUrl, "desktop")
    : liveUrl
      ? `/api/screenshot?url=${encodeURIComponent(
          liveUrl
        )}&viewport=desktop${versionParam}`
      : null;

  // Mobile image resolution:
  // 1. Persisted mobile Cover Media (Cloudinary CDN, WebP/AVIF w_540 optimized)
  // 2. Redis + Edge-cached /api/screenshot mobile endpoint (if liveUrl exists and no manual landscape override)
  // 3. Fallback to coverUrl if only manual cover exists
  const mobileSrc = mobileCoverUrl
    ? optimizeScreenshotUrl(mobileCoverUrl, "mobile")
    : !coverUrl && liveUrl
      ? `/api/screenshot?url=${encodeURIComponent(
          liveUrl
        )}&viewport=mobile${versionParam}`
      : coverUrl
        ? optimizeScreenshotUrl(coverUrl, "mobile")
        : null;

  // Catch cached/pre-hydration browser completion so previews never get stuck on spinner
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setImageLoaded(true);
    }
  }, [desktopSrc, mobileSrc]);

  const hasDedicatedMobileView = Boolean(mobileCoverUrl || (!coverUrl && liveUrl));
  const aspectClass = hasDedicatedMobileView
    ? "aspect-[4/5] max-h-[420px] sm:max-h-none sm:aspect-[16/10]"
    : "aspect-[16/10]";

  return (
    <div className="group/browser relative w-full rounded-xl overflow-hidden border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-md">
      {/* Adaptive Chrome Header (Desktop Traffic Lights / Mobile Bar) */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-secondary/50 select-none">
        {/* Desktop Window Dots */}
        <div className="hidden sm:flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/80 dark:bg-red-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80 dark:bg-amber-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80 dark:bg-emerald-500/70" />
        </div>

        {/* Mobile Device Indicator */}
        <div className="flex sm:hidden items-center gap-1 text-muted-foreground">
          <Smartphone className="w-3.5 h-3.5 text-primary" />
          <span className="text-[9.5px] font-mono uppercase tracking-wider">
            Mobile
          </span>
        </div>

        {/* Browser Address Bar Pill */}
        <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-background/80 border border-border text-[10.5px] font-mono text-muted-foreground max-w-[170px] sm:max-w-xs truncate">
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

      {/* Responsive Screenshot & Viewport Container */}
      <div
        className={`relative w-full ${aspectClass} bg-background overflow-hidden flex items-center justify-center`}
      >
        {/* Loading Skeleton */}
        {!imageLoaded && desktopSrc && !hasError && (
          <div className="absolute inset-0 bg-muted/50 animate-pulse flex flex-col items-center justify-center gap-2 z-0">
            <Globe className="w-6 h-6 text-muted-foreground/40 animate-spin" />
            <span className="text-[10px] font-mono text-muted-foreground/60">
              Loading preview...
            </span>
          </div>
        )}

        {/* Responsive <picture> Art Direction: Mobile screenshot on < 640px, Desktop on >= 640px */}
        {desktopSrc && !hasError ? (
          <picture className="w-full h-full block">
            {mobileSrc && (
              <source media="(max-width: 639px)" srcSet={mobileSrc} />
            )}
            <img
              ref={imgRef}
              src={desktopSrc}
              alt={`${title} live website screenshot`}
              loading={eager ? "eager" : "lazy"}
              fetchPriority={eager ? "high" : "auto"}
              decoding="async"
              onLoad={() => setImageLoaded(true)}
              onError={() => {
                setHasError(true);
                setImageLoaded(true);
              }}
              className={`w-full h-full object-cover object-top transition-all duration-500 ease-out group-hover/browser:scale-[1.03] ${imageLoaded ? "opacity-100" : "opacity-0"
                }`}
            />
          </picture>
        ) : (
          /* Graceful Fallback if offline or no URL */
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
            className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background/90 hover:bg-background text-foreground text-xs font-semibold shadow-lg border border-border backdrop-blur-md sm:opacity-0 sm:group-hover/browser:opacity-100 transition-all duration-200"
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

  const cacheVersion = project.screenshotCapturedAt
    ? new Date(project.screenshotCapturedAt).getTime()
    : null;

  return (
    <Card
      className={`gap-0 ring-0 p-4 sm:p-5 rounded-2xl bento-card bento-card-interactive flex flex-col justify-between transition-all duration-200 ${featuredLayout ? "md:p-6" : ""
        }`}
    >
      <div>
        {/* Browser Mockup Visual Preview */}
        <div className="mb-4">
          <ProjectScreenshotPreview
            liveUrl={project.liveUrl}
            coverUrl={project.coverMedia?.url}
            mobileCoverUrl={project.mobileCoverMedia?.url}
            cacheVersion={cacheVersion}
            eager={featuredLayout || Boolean(project.featured)}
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
              <span>{cleanDomain(project.liveUrl)}</span>
              <ArrowUpRight className="w-3 h-3 text-primary" />
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}
