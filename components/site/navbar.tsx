"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const DRAWER_LINKS = [
  { label: "Home Overview", href: "/", tag: "/" },
  { label: "Projects & Case Studies", href: "/projects", tag: "/projects" },
  { label: "Engineering Blog", href: "/blog", tag: "/blog" },
  { label: "Services & Sprints", href: "/services", tag: "/services" },
  { label: "About & Philosophy", href: "/about", tag: "/about" },
  { label: "Start a Project", href: "/contact", tag: "/contact" },
];

const DOCK_ITEMS = [
  {
    href: "/",
    label: "Home",
    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  },
  {
    href: "/projects",
    label: "Work",
    icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
  },
  {
    href: "/blog",
    label: "Blog",
    icon: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z",
  },
  {
    href: "/services",
    label: "Services",
    icon: "M13 10V3L4 14h7v7l9-11h-7z",
  },
  {
    href: "/contact",
    label: "Contact",
    icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  },
];

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Navbar({
  availableForWork = true,
  availabilityText = "Available for Q4/Q1 Engineering",
}: {
  availableForWork?: boolean;
  availabilityText?: string;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname() || "/";

  const isProjectDetail =
    pathname.startsWith("/projects/") && pathname !== "/projects";
  const isBlogDetail = pathname.startsWith("/blog/") && pathname !== "/blog";
  const isDetail = isProjectDetail || isBlogDetail;
  const backTarget = isProjectDetail ? "/projects" : "/blog";
  const backLabel = isProjectDetail ? "All Projects" : "All Articles";

  return (
    <>
      <header className="sticky top-[51px] z-30 w-full bg-white/80 dark:bg-obsidian-950/80 backdrop-blur-xl border-b border-zinc-200/70 dark:border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4">
          {/* Left: mobile detail back-link, otherwise brand */}
          {isDetail && (
            <Link
              href={backTarget}
              className="md:hidden inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white py-1 pr-2 transition"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <span>{backLabel}</span>
            </Link>
          )}
          <Link
            href="/"
            className={`${
              isDetail ? "hidden md:flex" : "flex"
            } items-center gap-2.5 md:gap-3 text-left group shrink-0`}
          >
            <div className="w-7 h-7 md:w-9 md:h-9 rounded-lg md:rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 p-[1px]">
              <div className="w-full h-full rounded-[7px] md:rounded-[11px] bg-zinc-950 text-white font-mono text-[11px] md:text-xs font-bold flex items-center justify-center">
                RT
              </div>
            </div>
            <div>
              <div className="text-[13px] md:text-sm font-display font-bold tracking-tight leading-none text-zinc-900 dark:text-white group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                Rahul Tanwar
              </div>
              <div className="font-mono text-[9.5px] md:text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5 md:mt-1">
                <span className="md:hidden">v4.2 • Next.js SSR</span>
                <span className="hidden md:inline">
                  Staff Full-Stack &amp; AI Systems
                </span>
              </div>
            </div>
          </Link>

          {/* Center: desktop primary navigation (only <nav> on public pages) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 p-1 rounded-2xl bg-zinc-100/80 dark:bg-white/[0.04] border border-zinc-200/70 dark:border-white/[0.06]"
          >
            {NAV_LINKS.map((l) => {
              const active = isActivePath(pathname, l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition ${
                    active
                      ? "bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs font-semibold"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: availability, CV, mobile menu */}
          <div className="flex items-center gap-2 md:gap-2.5 shrink-0">
            {availableForWork && (
              <Link
                href="/contact"
                title={availabilityText}
                className="inline-flex items-center gap-1.5 md:gap-2 px-2.5 md:px-3 py-1 md:py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[10.5px] md:text-xs font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15 transition"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="sm:hidden">Open</span>
                <span className="hidden sm:inline max-w-[210px] truncate">
                  {availabilityText}
                </span>
              </Link>
            )}

            <a
              href="/api/resume"
              className="hidden md:flex px-3.5 py-2 rounded-xl bento-card bento-card-interactive text-xs font-semibold text-zinc-800 dark:text-zinc-200 items-center gap-1.5"
            >
              <span className="text-emerald-500">↓</span>
              <span>CV</span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label="Command Menu"
              aria-expanded={drawerOpen}
              className="md:hidden w-8 h-8 rounded-xl bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200/80 dark:border-white/10 flex items-center justify-center text-zinc-700 dark:text-zinc-200 active:scale-95 hover:border-indigo-500/40 transition"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={drawerOpen ? "M6 18L18 6M6 6l12 12" : "M4 7h16M4 12h16M4 17h10"}
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile command drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-label="Command Navigation"
          className="md:hidden fixed inset-0 z-40 bg-zinc-950/60 backdrop-blur-sm flex items-start justify-center pt-28 px-4 fade-slide"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white/95 dark:bg-obsidian-950/95 backdrop-blur-xl border border-zinc-200/80 dark:border-white/10 shadow-2xl p-4 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between px-2">
              <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                Command Navigation
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.07] text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              >
                ESC ✕
              </button>
            </div>

            <div className="space-y-1">
              {DRAWER_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition ${
                    isActivePath(pathname, l.href)
                      ? "bg-indigo-500/15 border border-indigo-500/30 text-indigo-600 dark:text-indigo-300 font-semibold"
                      : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5"
                  }`}
                >
                  <span className="text-xs">{l.label}</span>
                  <span className="font-mono text-[10.5px] text-zinc-400">
                    {l.tag}
                  </span>
                </Link>
              ))}
            </div>

            <div className="space-y-2 pt-3 border-t border-zinc-200/80 dark:border-white/10">
              <a
                href="/api/resume"
                onClick={() => setDrawerOpen(false)}
                className="w-full py-2.5 px-4 rounded-xl bento-card text-xs font-medium flex items-center justify-between text-zinc-900 dark:text-zinc-100"
              >
                <span className="flex items-center gap-2">
                  <span className="text-emerald-500">↓</span>
                  <span>Download Resume PDF</span>
                </span>
                <span className="font-mono text-[10px] text-zinc-400">
                  /api/resume
                </span>
              </a>
              <Link
                href="/admin"
                onClick={() => setDrawerOpen(false)}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 text-white text-xs font-semibold flex items-center justify-between shadow-lg shadow-indigo-500/20"
              >
                <span>Launch Headless Admin CMS</span>
                <span className="font-mono text-[10.5px]">/admin →</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile floating glass dock */}
      <div className="md:hidden fixed bottom-2.5 inset-x-3.5 z-30 pointer-events-none flex justify-center">
        <div
          role="toolbar"
          aria-label="Mobile quick navigation"
          className="pointer-events-auto w-full max-w-[380px] px-1.5 py-1.5 rounded-2xl bg-white/85 dark:bg-obsidian-900/85 backdrop-blur-xl border border-zinc-200/90 dark:border-white/10 shadow-2xl flex items-center justify-between"
        >
          {DOCK_ITEMS.map((it) => (
            <Link
              key={it.href}
              href={it.href}
              className={`flex-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 transition ${
                isActivePath(pathname, it.href)
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 shadow-xs"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
              }`}
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d={it.icon} />
              </svg>
              <span className="text-[9.5px] font-medium tracking-tight">
                {it.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
