"use client";

import { useState } from "react";
import Image from "next/image";
import { optimizeScreenshotUrl } from "@/lib/screenshot";
import { cn } from "cn";
import { ArrowUpRight, ExternalLink, Globe, Lock, Smartphone } from "lucide-react";

const ALLOWED_IMAGE_HOSTS = new Set([
  "res.cloudinary.com",
  "api.microlink.io",
  "s0.wp.com",
]);

export function shouldSkipNextImageOptimization(src: string): boolean {
  if (!src) return true;
  if (src.startsWith("/api/")) return true;
  if (src.startsWith("data:") || src.startsWith("blob:")) return true;
  if (src.split("?", 1)[0].toLowerCase().endsWith(".svg")) return true;
  if (src.startsWith("/")) return false;

  try {
    const parsed = new URL(src);
    if (parsed.protocol !== "https:") return true;
    const host = parsed.hostname.toLowerCase();
    if (ALLOWED_IMAGE_HOSTS.has(host) || host.endsWith(".amazonaws.com")) {
      return false;
    }
    return true;
  } catch {
    return true;
  }
}

export function cleanDisplayDomain(url?: string | null): string {
  if (!url) return "live-preview";
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/^www\./, "");
  }
}

export function resolveProjectScreenshotSrc({
  coverUrl,
  mobileCoverUrl,
  liveUrl,
  viewport,
  cacheVersion,
}: {
  coverUrl?: string | null;
  mobileCoverUrl?: string | null;
  liveUrl?: string | null;
  viewport: "desktop" | "mobile";
  cacheVersion?: string | number | null;
}): string | null {
  const versionParam = cacheVersion ? `&v=${cacheVersion}` : "";

  if (viewport === "desktop") {
    if (coverUrl) return optimizeScreenshotUrl(coverUrl, "desktop");
    if (liveUrl) {
      return `/api/screenshot?url=${encodeURIComponent(
        liveUrl
      )}&viewport=desktop${versionParam}`;
    }
    if (mobileCoverUrl) return optimizeScreenshotUrl(mobileCoverUrl, "desktop");
    return null;
  }

  if (mobileCoverUrl) return optimizeScreenshotUrl(mobileCoverUrl, "mobile");
  if (!coverUrl && liveUrl) {
    return `/api/screenshot?url=${encodeURIComponent(
      liveUrl
    )}&viewport=mobile${versionParam}`;
  }
  if (coverUrl) return optimizeScreenshotUrl(coverUrl, "mobile");
  return null;
}

export interface BrowserFrameProps {
  src?: string | null;
  alt: string;
  liveUrl?: string | null;
  domainLabel?: string;
  cacheVersion?: string | number | null;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  preload?: boolean;
  showVisitBadge?: boolean;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  className?: string;
  imageClassName?: string;
}

export function BrowserFrame({
  src,
  alt,
  liveUrl,
  domainLabel,
  cacheVersion,
  width = 1440,
  height = 900,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px",
  priority = false,
  preload = false,
  showVisitBadge = true,
  fallbackTitle,
  fallbackSubtitle = "Live client website",
  className,
  imageClassName,
}: BrowserFrameProps) {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [errorSrc, setErrorSrc] = useState<string | null>(null);

  const resolvedSrc =
    src ??
    resolveProjectScreenshotSrc({
      liveUrl,
      viewport: "desktop",
      cacheVersion,
    });

  const domain = domainLabel || cleanDisplayDomain(liveUrl);
  const shouldPreload = Boolean(preload || priority);
  const isLoaded = Boolean(resolvedSrc && loadedSrc === resolvedSrc);
  const hasError = Boolean(resolvedSrc && errorSrc === resolvedSrc);
  const unoptimized = resolvedSrc
    ? shouldSkipNextImageOptimization(resolvedSrc)
    : true;

  return (
    <div
      className={cn(
        "group/browser relative w-full rounded-xl overflow-hidden border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-md",
        className
      )}
    >
      {/* Browser Window Chrome */}
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b border-border bg-secondary/50 select-none">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/80 dark:bg-red-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80 dark:bg-amber-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80 dark:bg-emerald-500/70" />
        </div>

        <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-background/80 border border-border text-sm font-mono text-muted-foreground min-w-0 max-w-[200px] sm:max-w-xs">
          <Lock className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
          <span className="truncate">{domain}</span>
        </div>

        <div className="flex items-center gap-1 text-muted-foreground shrink-0">
          {liveUrl ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${domain} in new tab`}
              className="p-1 rounded hover:text-primary transition"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ) : (
            <Globe className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
          )}
        </div>
      </div>

      {/* Desktop Viewport */}
      <div className="relative w-full aspect-[16/10] bg-background overflow-hidden flex items-center justify-center">
        {resolvedSrc && !isLoaded && !hasError && (
          <div className="absolute inset-0 bg-muted/50 animate-pulse flex flex-col items-center justify-center gap-2 z-0">
            <Globe
              className="w-6 h-6 text-muted-foreground/50 animate-spin"
              aria-hidden="true"
            />
            <span className="text-sm font-mono text-muted-foreground/70">
              Loading preview...
            </span>
          </div>
        )}

        {resolvedSrc && !hasError ? (
          <Image
            src={resolvedSrc}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            quality={75}
            loading={shouldPreload ? "eager" : "lazy"}
            fetchPriority={shouldPreload ? "high" : undefined}
            unoptimized={unoptimized}
            onLoad={() => setLoadedSrc(resolvedSrc)}
            onError={() => {
              setErrorSrc(resolvedSrc);
              setLoadedSrc(resolvedSrc);
            }}
            className={cn(
              "w-full h-full object-cover object-top transition-all duration-500 ease-out group-hover/browser:scale-[1.03]",
              isLoaded ? "opacity-100" : "opacity-0",
              imageClassName
            )}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-secondary/30">
            <Globe className="w-8 h-8 text-primary/40 mb-2" aria-hidden="true" />
            <div className="font-display text-base font-semibold text-foreground">
              {fallbackTitle || alt}
            </div>
            <div className="text-sm text-muted-foreground mt-0.5">
              {fallbackSubtitle}
            </div>
          </div>
        )}

        {liveUrl && showVisitBadge && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background/90 hover:bg-background text-foreground text-sm font-semibold shadow-lg border border-border backdrop-blur-md sm:opacity-0 sm:group-hover/browser:opacity-100 transition-all duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <span>Visit Live Site</span>
            <ArrowUpRight className="w-4 h-4 text-primary" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}

export interface PhoneFrameProps {
  src?: string | null;
  alt: string;
  liveUrl?: string | null;
  cacheVersion?: string | number | null;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  preload?: boolean;
  fallbackTitle?: string;
  className?: string;
  imageClassName?: string;
}

export function PhoneFrame({
  src,
  alt,
  liveUrl,
  cacheVersion,
  width = 390,
  height = 844,
  sizes = "(max-width: 640px) 75vw, 280px",
  priority = false,
  preload = false,
  fallbackTitle,
  className,
  imageClassName,
}: PhoneFrameProps) {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [errorSrc, setErrorSrc] = useState<string | null>(null);

  const resolvedSrc =
    src ??
    resolveProjectScreenshotSrc({
      liveUrl,
      viewport: "mobile",
      cacheVersion,
    });

  const shouldPreload = Boolean(preload || priority);
  const isLoaded = Boolean(resolvedSrc && loadedSrc === resolvedSrc);
  const hasError = Boolean(resolvedSrc && errorSrc === resolvedSrc);
  const unoptimized = resolvedSrc
    ? shouldSkipNextImageOptimization(resolvedSrc)
    : true;

  return (
    <div
      className={cn(
        "relative w-full max-w-[280px] mx-auto rounded-[2.25rem] border-4 border-border bg-card shadow-xl p-2 select-none",
        className
      )}
    >
      {/* Top Speaker / Camera Notch */}
      <div
        className="w-20 h-4 mx-auto mb-1.5 rounded-full bg-secondary border border-border/80"
        aria-hidden="true"
      />

      {/* Mobile Screen */}
      <div className="relative w-full aspect-[9/19.5] rounded-[1.75rem] overflow-hidden bg-background border border-border/60 flex items-center justify-center">
        {resolvedSrc && !isLoaded && !hasError && (
          <div className="absolute inset-0 bg-muted/50 animate-pulse flex flex-col items-center justify-center gap-2 z-0 p-4 text-center">
            <Smartphone
              className="w-6 h-6 text-muted-foreground/50"
              aria-hidden="true"
            />
            <span className="text-sm font-mono text-muted-foreground/70">
              Loading mobile view...
            </span>
          </div>
        )}

        {resolvedSrc && !hasError ? (
          <Image
            src={resolvedSrc}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            quality={75}
            loading={shouldPreload ? "eager" : "lazy"}
            fetchPriority={shouldPreload ? "high" : undefined}
            unoptimized={unoptimized}
            onLoad={() => setLoadedSrc(resolvedSrc)}
            onError={() => {
              setErrorSrc(resolvedSrc);
              setLoadedSrc(resolvedSrc);
            }}
            className={cn(
              "w-full h-full object-cover object-top transition-opacity duration-500 ease-out",
              isLoaded ? "opacity-100" : "opacity-0",
              imageClassName
            )}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center bg-secondary/30">
            <Smartphone
              className="w-7 h-7 text-primary/40 mb-2"
              aria-hidden="true"
            />
            <div className="font-display text-sm font-semibold text-foreground">
              {fallbackTitle || alt}
            </div>
            <div className="text-sm text-muted-foreground mt-1">
              Mobile preview
            </div>
          </div>
        )}
      </div>

      {/* Bottom Home Indicator */}
      <div
        className="w-24 h-1 mx-auto mt-2 rounded-full bg-muted-foreground/30"
        aria-hidden="true"
      />
    </div>
  );
}
