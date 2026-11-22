"use client";

import { useState } from "react";

export interface TestimonialItem {
  id: string;
  clientName: string;
  clientRole: string;
  company: string;
  content: string;
  rating: number;
}

export function TestimonialsCarousel({
  testimonials,
}: {
  testimonials: TestimonialItem[];
}) {
  const [idx, setIdx] = useState(0);

  if (testimonials.length === 0) return null;

  const active = testimonials[idx % testimonials.length];

  function cycle(dir: number) {
    setIdx((prev) => (prev + dir + testimonials.length) % testimonials.length);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
            Endorsements
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white mt-0.5">
            Client Endorsements
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => cycle(-1)}
            aria-label="Previous testimonial"
            className="w-8 h-8 rounded-xl bento-card flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:border-indigo-500/40 transition"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => cycle(1)}
            aria-label="Next testimonial"
            className="w-8 h-8 rounded-xl bento-card flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:border-indigo-500/40 transition"
          >
            ›
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 rounded-2xl bento-card fade-slide" key={active.id}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-amber-400 text-xs tracking-wider" aria-label={`${active.rating || 5} out of 5 stars`}>
            {"★".repeat(active.rating || 5)}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-mono text-[10px]">
            ✓ Verified Client
          </span>
        </div>

        <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
          &ldquo;{active.content}&rdquo;
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-white/[0.06]">
          <div>
            <div className="text-sm font-semibold text-zinc-900 dark:text-white">
              {active.clientName}
            </div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              {active.clientRole}
              {active.company ? `, ${active.company}` : ""}
            </div>
          </div>
          <span className="font-mono text-xs text-zinc-400">
            0{(idx % testimonials.length) + 1}/0{testimonials.length}
          </span>
        </div>
      </div>
    </div>
  );
}
