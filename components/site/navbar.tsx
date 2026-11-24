"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { cn } from "cn";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const DRAWER_LINKS = [
  { label: "Home Overview", href: "/" },
  { label: "Projects & Case Studies", href: "/projects" },
  { label: "Engineering Blog", href: "/blog" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Start a Project", href: "/contact" },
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
  availabilityText = "Available for Full-Stack Projects",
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
      <header className="sticky top-0 z-30 w-full bg-background/85 backdrop-blur-xl border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4">
          {/* Left: mobile detail back-link, otherwise brand */}
          {isDetail && (
            <Link
              href={backTarget}
              className="md:hidden inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground py-1 pr-2 transition"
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
            <div className="w-7 h-7 md:w-9 md:h-9 rounded-lg md:rounded-xl bg-gradient-to-br from-[var(--theme-primary)] to-[var(--theme-primary-end)] p-[1px]">
              <div className="w-full h-full rounded-[7px] md:rounded-[11px] bg-[var(--theme-dark-bg)] text-[var(--theme-dark-fg)] font-mono text-[11px] md:text-xs font-bold flex items-center justify-center">
                RT
              </div>
            </div>
            <div>
              <div className="text-[13px] md:text-sm font-display font-bold tracking-tight leading-none text-foreground group-hover:text-primary transition-colors">
                Rahul Tanwar
              </div>
              <div className="font-mono text-[9.5px] md:text-[10px] text-muted-foreground mt-0.5 md:mt-1">
                <span>Full-Stack Software Engineer</span>
              </div>
            </div>
          </Link>

          {/* Center: desktop primary navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 p-1 rounded-2xl bg-secondary border border-border"
          >
            {NAV_LINKS.map((l) => {
              const active = isActivePath(pathname, l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition ${
                    active
                      ? "bg-card text-foreground shadow-xs font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: theme toggle, availability, CV, mobile menu */}
          <div className="flex items-center gap-2 md:gap-2.5 shrink-0">
            <ThemeToggle />

            {availableForWork && (
              <Link href="/contact" title={availabilityText}>
                <Badge
                  variant="outline"
                  className="h-auto px-2.5 md:px-3 py-1 md:py-1.5 rounded-full bg-primary/10 border-primary/25 text-[10.5px] md:text-xs font-medium text-primary hover:bg-primary/15 transition gap-1.5 md:gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  <span className="sm:hidden">Open</span>
                  <span className="hidden sm:inline max-w-[210px] truncate">
                    {availabilityText}
                  </span>
                </Badge>
              </Link>
            )}

            <a
              href="/api/resume"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "hidden md:inline-flex h-9 px-3.5 rounded-xl bento-card bento-card-interactive text-xs font-semibold text-foreground gap-1.5"
              )}
            >
              <span className="text-primary">↓</span>
              <span>CV</span>
            </a>

            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label="Command Menu"
              aria-expanded={drawerOpen}
              className="md:hidden w-8 h-8 rounded-xl bg-secondary border-border text-foreground active:scale-95 hover:border-primary/40"
            >
              {drawerOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-label="Navigation Menu"
          className="md:hidden fixed inset-0 z-40 bg-[var(--theme-dark-bg)]/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4 fade-slide"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-card/95 backdrop-blur-xl border border-border shadow-2xl p-4 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between px-2">
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Navigation
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label="Close navigation menu"
                onClick={() => setDrawerOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
              </Button>
            </div>

            <div className="space-y-1">
              {DRAWER_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setDrawerOpen(false)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition ${
                    isActivePath(pathname, l.href)
                      ? "bg-primary/15 border border-primary/30 text-primary font-semibold"
                      : "text-foreground/80 hover:bg-secondary"
                  }`}
                >
                  <span className="text-xs">{l.label}</span>
                  <span className="text-xs text-muted-foreground">→</span>
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-border">
              <a
                href="/api/resume"
                onClick={() => setDrawerOpen(false)}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "w-full h-10 px-4 rounded-xl bento-card text-xs font-medium flex items-center justify-between text-foreground"
                )}
              >
                <span className="flex items-center gap-2">
                  <span className="text-primary">↓</span>
                  <span>Download Resume PDF</span>
                </span>
                <span className="text-xs text-muted-foreground">PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Mobile floating glass dock */}
      <div className="md:hidden fixed bottom-2.5 inset-x-3.5 z-30 pointer-events-none flex justify-center">
        <div
          role="toolbar"
          aria-label="Mobile quick navigation"
          className="pointer-events-auto w-full max-w-[380px] px-1.5 py-1.5 rounded-2xl bg-card/90 backdrop-blur-xl border border-border shadow-2xl flex items-center justify-between"
        >
          {DOCK_ITEMS.map((it) => (
            <Link
              key={it.href}
              href={it.href}
              className={`flex-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 transition ${
                isActivePath(pathname, it.href)
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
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
