"use client";

import { useState, ViewTransition } from "react";
import { CheckCircle2, MonitorSmartphone, Smartphone, Images } from "lucide-react";
import {
  BrowserFrame,
  PhoneFrame,
  resolveProjectScreenshotSrc,
} from "@/components/site/device-frames";
import type { DiagramAccent } from "@/components/site/project-diagram";

export interface ProjectGalleryImage {
  id?: string;
  url: string;
  alt?: string | null;
}

export interface ProjectArchitectureGalleryProps {
  title: string;
  liveUrl?: string | null;
  desktopSrc?: string | null;
  mobileSrc?: string | null;
  coverUrl?: string | null;
  mobileCoverUrl?: string | null;
  coverAlt?: string | null;
  mobileCoverAlt?: string | null;
  cacheVersion?: string | number | null;
  galleryImages?: ProjectGalleryImage[];
  priority?: boolean;
  transitionName?: string;
  // Kept optional for backwards compatibility with existing callers
  accent?: DiagramAccent;
  metrics?: string | null;
}

const MOBILE_HIGHLIGHTS = [
  "Loads fast on every phone",
  "Looks great on any screen",
  "One-tap WhatsApp enquiry button",
] as const;

// TODO(owner): Upload 3–4 extra case-study gallery screenshots (1440×900) in Admin → Projects → Media to add inner-page preview tabs.
export function ProjectArchitectureGallery({
  title,
  liveUrl,
  desktopSrc,
  mobileSrc,
  coverUrl,
  mobileCoverUrl,
  coverAlt,
  mobileCoverAlt,
  cacheVersion,
  galleryImages = [],
  priority = false,
  transitionName,
}: ProjectArchitectureGalleryProps) {
  const [activeTab, setActiveTab] = useState(0);

  const resolvedDesktopSrc =
    desktopSrc ??
    resolveProjectScreenshotSrc({
      coverUrl,
      mobileCoverUrl,
      liveUrl,
      viewport: "desktop",
      cacheVersion,
    });

  const resolvedMobileSrc =
    mobileSrc ??
    resolveProjectScreenshotSrc({
      coverUrl,
      mobileCoverUrl,
      liveUrl,
      viewport: "mobile",
      cacheVersion,
    });

  const tabs = [
    { id: "devices", label: "Desktop & Phone", kind: "devices" as const },
    { id: "mobile", label: "Phone Experience", kind: "mobile" as const },
    ...galleryImages.map((img, idx) => ({
      id: img.id || `screen-${idx + 1}`,
      label: img.alt?.trim() ? img.alt.trim().slice(0, 24) : `Screen ${idx + 1}`,
      kind: "image" as const,
      image: img,
    })),
  ];

  const currentTab = tabs[activeTab] ?? tabs[0];

  return (
    <div className="space-y-4">
      {/* View Switcher Tabs */}
      <div
        className="flex flex-wrap items-center justify-between gap-3"
        role="tablist"
        aria-label="Live website preview views"
      >
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab, idx) => {
            const selected = idx === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(idx)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium transition ${
                  selected
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bento-card text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                {tab.kind === "devices" && (
                  <MonitorSmartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                {tab.kind === "mobile" && (
                  <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                {tab.kind === "image" && (
                  <Images className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-sm text-muted-foreground">
          Live desktop and phone views
        </span>
      </div>

      {/* Active View Panel */}
      {currentTab.kind === "devices" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-8">
            {transitionName ? (
              <ViewTransition
                name={transitionName}
                share="project-morph"
                default="none"
              >
                <BrowserFrame
                  src={resolvedDesktopSrc}
                  alt={coverAlt || `${title} desktop website screenshot`}
                  liveUrl={liveUrl}
                  cacheVersion={cacheVersion}
                  priority={priority}
                  fallbackTitle={title}
                  fallbackSubtitle="Live client website"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="shadow-xl"
                />
              </ViewTransition>
            ) : (
              <BrowserFrame
                src={resolvedDesktopSrc}
                alt={coverAlt || `${title} desktop website screenshot`}
                liveUrl={liveUrl}
                cacheVersion={cacheVersion}
                priority={priority}
                fallbackTitle={title}
                fallbackSubtitle="Live client website"
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="shadow-xl"
              />
            )}
          </div>
          <div className="lg:col-span-4 flex justify-center">
            <PhoneFrame
              src={resolvedMobileSrc}
              alt={mobileCoverAlt || `${title} mobile website screenshot`}
              liveUrl={liveUrl}
              cacheVersion={cacheVersion}
              fallbackTitle={title}
              sizes="(max-width: 640px) 70vw, 240px"
              className="max-w-[230px] sm:max-w-[250px]"
            />
          </div>
        </div>
      )}

      {currentTab.kind === "mobile" && (
        <div className="rounded-3xl bento-card p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 flex justify-center">
            <PhoneFrame
              src={resolvedMobileSrc}
              alt={mobileCoverAlt || `${title} mobile phone preview`}
              liveUrl={liveUrl}
              cacheVersion={cacheVersion}
              fallbackTitle={title}
              sizes="(max-width: 640px) 75vw, 260px"
            />
          </div>
          <div className="md:col-span-7 space-y-3">
            <div className="font-mono text-sm uppercase tracking-wider text-primary">
              Phone Experience
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground leading-snug">
              Built for customers browsing on their phones
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Every button, photo, and order step fits comfortably on a phone screen so visitors can message you in seconds.
            </p>
            <ul className="space-y-2 pt-1">
              {MOBILE_HIGHLIGHTS.map((item) => (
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
          </div>
        </div>
      )}

      {currentTab.kind === "image" && (
        <BrowserFrame
          src={currentTab.image.url}
          alt={currentTab.image.alt || `${title} website screen`}
          liveUrl={liveUrl}
          showVisitBadge={false}
          fallbackTitle={title}
          fallbackSubtitle="Project screenshot"
          sizes="(max-width: 1024px) 100vw, 960px"
          className="shadow-xl"
        />
      )}
    </div>
  );
}
