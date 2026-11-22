"use client";

import { useState } from "react";

export interface FaqItem {
  q: string;
  a: string;
}

export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <div className="space-y-2.5">
      {faqs.map((f, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={f.q} className="rounded-2xl bento-card overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="w-full p-4 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white"
            >
              <span>{f.q}</span>
              <span className="font-mono text-zinc-400 shrink-0">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <div className="px-4 pb-4 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed border-t border-zinc-100 dark:border-white/[0.05] pt-3">
                {f.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
