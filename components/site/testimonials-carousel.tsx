"use client";

import { useState } from "react";
import Image from "next/image";
import { shouldSkipNextImageOptimization } from "@/components/site/device-frames";

export interface TestimonialItem {
  id: string;
  clientName: string;
  clientRole: string;
  company: string;
  content: string;
  rating: number;
  avatarUrl?: string | null;
}

export function TestimonialsCarousel({
  testimonials,
}: {
  testimonials: TestimonialItem[];
}) {
  const [idx, setIdx] = useState(0);

  if (testimonials.length === 0) return null;

  const active = testimonials[idx % testimonials.length];
  const initial = active.clientName.trim().charAt(0).toUpperCase() || "C";

  function cycle(dir: number) {
    setIdx((prev) => (prev + dir + testimonials.length) % testimonials.length);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-mono text-sm uppercase tracking-widest text-primary">
            Endorsements
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-foreground mt-0.5">
            Client Endorsements
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => cycle(-1)}
            aria-label="Previous testimonial"
            className="w-8 h-8 rounded-xl bento-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => cycle(1)}
            aria-label="Next testimonial"
            className="w-8 h-8 rounded-xl bento-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition"
          >
            ›
          </button>
        </div>
      </div>

      <div
        className="p-5 sm:p-6 rounded-2xl bento-card fade-slide"
        key={active.id}
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className="text-primary text-sm tracking-wider"
            aria-label={`${active.rating || 5} out of 5 stars`}
          >
            {"★".repeat(active.rating || 5)}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-sm">
            ✓ Verified Client
          </span>
        </div>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
          &ldquo;{active.content}&rdquo;
        </p>

        <div className="flex items-center justify-between gap-3 pt-3 border-t border-zinc-100 dark:border-white/[0.06]">
          <div className="flex items-center gap-3 min-w-0">
            {active.avatarUrl ? (
              <Image
                src={active.avatarUrl}
                alt={active.clientName}
                width={40}
                height={40}
                sizes="40px"
                loading="lazy"
                unoptimized={shouldSkipNextImageOptimization(active.avatarUrl)}
                className="h-10 w-10 rounded-full object-cover border border-border shrink-0"
              />
            ) : (
              <div
                className="h-10 w-10 rounded-full bg-primary/10 border border-primary/20 text-primary font-display text-sm font-bold flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                {initial}
              </div>
            )}

            <div className="min-w-0">
              <div className="text-sm font-semibold text-zinc-900 dark:text-white truncate">
                {active.clientName}
              </div>
              <div className="text-sm text-zinc-500 dark:text-zinc-400 truncate">
                {active.clientRole}
                {active.company ? `, ${active.company}` : ""}
              </div>
            </div>
          </div>

          <span className="font-mono text-sm text-zinc-400 shrink-0">
            0{(idx % testimonials.length) + 1}/0{testimonials.length}
          </span>
        </div>
      </div>
    </div>
  );
}
