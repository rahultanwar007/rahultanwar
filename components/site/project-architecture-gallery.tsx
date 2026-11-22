"use client";

import { useState } from "react";
import { ProjectDiagram, type DiagramAccent } from "./project-diagram";

const SLIDES = [
  {
    label: "System Architecture Topology",
    leftLabel: "EDGE API",
    rightLabel: "CLUSTER",
    metric: "24ms P99",
  },
  {
    label: "Latency & Throughput Telemetry",
    leftLabel: "INGEST",
    rightLabel: "ROLLUPS",
    metric: "48k evt/s",
  },
  {
    label: "Database Schema & Indexing",
    leftLabel: "PRISMA",
    rightLabel: "POSTGRES",
    metric: "99.99% SLA",
  },
];

export function ProjectArchitectureGallery({
  accent,
  title,
  metrics,
}: {
  accent: DiagramAccent;
  title: string;
  metrics?: string | null;
}) {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const current = SLIDES[galleryIdx];

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {current.label}
        </span>
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Architecture Slides">
          {SLIDES.map((s, idx) => (
            <button
              key={s.label}
              type="button"
              role="tab"
              onClick={() => setGalleryIdx(idx)}
              aria-label={s.label}
              aria-selected={galleryIdx === idx}
              className={`h-1.5 rounded-full transition-all ${
                galleryIdx === idx
                  ? "w-6 bg-indigo-500"
                  : "w-4 bg-zinc-300 dark:bg-white/15 hover:bg-zinc-400 dark:hover:bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>

      <ProjectDiagram
        accent={accent}
        title={title}
        leftLabel={current.leftLabel}
        rightLabel={current.rightLabel}
        centerMetric={galleryIdx === 0 && metrics ? metrics.split("·")[0].trim().slice(0, 14) : current.metric}
        heightClass="h-44 sm:h-52"
      />
    </div>
  );
}
