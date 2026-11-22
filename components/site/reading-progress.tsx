"use client";

import { useEffect, useState } from "react";

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function updateProgress() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(
        Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100)))
      );
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="sticky top-[107px] md:top-[115px] h-[2px] w-full bg-zinc-200/70 dark:bg-white/5 z-20 pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-100"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
