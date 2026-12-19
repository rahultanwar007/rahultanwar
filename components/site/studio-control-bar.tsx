"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { toggleThemeWithTransition } from "@/lib/theme-transition";

const emptySubscribe = () => () => {};

export function StudioControlBar({
  mode,
  hasUnread = false,
}: {
  mode: "public" | "admin";
  hasUnread?: boolean;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname() || "/";
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isDark = !mounted || resolvedTheme === "dark";

  return (
    <div
      role="region"
      aria-label="Studio Controls"
      className="sticky top-0 z-50 w-full bg-zinc-950/90 backdrop-blur-xl border-b border-white/10 px-3 sm:px-6 py-2"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2.5">
        {/* Mode Switcher */}
        <div className="inline-flex items-center p-0.5 rounded-xl bg-zinc-900 border border-white/10">
          <Link
            href="/"
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              mode === "public"
                ? "bg-white text-zinc-950 shadow-xs font-semibold"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Public Portfolio
          </Link>
          <Link
            href="/admin"
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
              mode === "admin"
                ? "bg-white text-zinc-950 shadow-xs font-semibold"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <span>Admin CMS</span>
            {hasUnread && (
              <span
                className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"
                title="Unread inquiries"
              />
            )}
          </Link>
        </div>

        <div className="flex items-center gap-2">
          {/* Live Route Inspector */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900/90 border border-white/10 text-sm font-mono text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-zinc-500">ROUTE:</span>
            <span className="text-primary font-semibold">{pathname}</span>
            <span className="text-zinc-600">|</span>
            <span className="text-zinc-400">Production Studio</span>
          </div>

          {/* Theme Toggle (separated from main navbar) */}
          <button
            type="button"
            onClick={(e) =>
              toggleThemeWithTransition(isDark ? "light" : "dark", setTheme, e)
            }
            title="Toggle Obsidian / Studio Light"
            aria-label="Toggle Dark or Light Theme"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-200 text-sm font-medium transition active:scale-95"
          >
            <span aria-hidden="true">{isDark ? "☾" : "☀"}</span>
            <span className="font-mono text-sm">
              {isDark ? "Obsidian" : "Studio Light"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
