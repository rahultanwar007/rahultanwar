"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { LanguageToggle } from "@/components/site/language-toggle";
import { BrandLogo } from "@/components/site/brand-logo";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { BRAND_NAME } from "@/lib/brand";
import {
  getLocaleFromPathname,
  localizeHref,
  stripLocalePrefix,
} from "@/lib/i18n/config";
import { HI_DICTIONARY } from "@/lib/i18n/dictionaries";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Plan your site", href: "/start" },
  { label: "Site Check", href: "/check" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const DRAWER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Plan your site", href: "/start" },
  { label: "Site Check", href: "/check" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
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
    icon: "M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z",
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
  const basePath = stripLocalePrefix(pathname);
  return href === "/" ? basePath === "/" : basePath.startsWith(href);
}

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const pathname = usePathname() || "/";
  const locale = getLocaleFromPathname(pathname);
  const isHi = locale === "hi";
  const homeHref = localizeHref("/", locale);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 12);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight > 0
          ? Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100)))
          : 0
      );
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const isProjectDetail =
    pathname.startsWith("/projects/") && pathname !== "/projects";
  const isBlogDetail = pathname.startsWith("/blog/") && pathname !== "/blog";
  const isDetail = isProjectDetail || isBlogDetail;
  const backTarget = localizeHref(isProjectDetail ? "/projects" : "/blog", locale);
  const backLabel = isProjectDetail
    ? isHi
      ? HI_DICTIONARY.nav.backToProjects
      : "All Projects"
    : isHi
      ? HI_DICTIONARY.nav.backToBlog
      : "All Articles";

  return (
    <>
      <header
        className={`sticky top-0 z-30 w-full backdrop-blur-xl border-b border-border transition-shadow duration-200 ${
          scrolled
            ? "shadow-md shadow-black/5 dark:shadow-black/25 bg-background/95"
            : "bg-background/85"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4">
          {/* Left: mobile detail back-link, otherwise brand */}
          {isDetail && (
            <Link
              href={backTarget}
              className="md:hidden inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground py-1 pr-2 transition"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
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
            href={homeHref}
            aria-label={`${BRAND_NAME} — ${isHi ? HI_DICTIONARY.nav.links["/"] : "Home"}`}
            className={`${
              isDetail ? "hidden md:flex" : "flex"
            } items-center text-left group shrink-0`}
          >
            <BrandLogo size="md" />
            <span className="sr-only">{BRAND_NAME}</span>
          </Link>

          {/* Center: desktop primary navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 p-1 rounded-2xl bg-secondary border border-border"
          >
            {NAV_LINKS.map((l) => {
              const active = isActivePath(pathname, l.href);
              const label = isHi ? HI_DICTIONARY.nav.links[l.href] ?? l.label : l.label;
              return (
                <Link
                  key={l.href}
                  href={localizeHref(l.href, locale)}
                  className={`inline-flex items-center gap-1.5 px-2.5 lg:px-3.5 py-1.5 rounded-xl text-sm font-medium transition whitespace-nowrap ${
                    active
                      ? "bg-card text-foreground shadow-xs font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-terracotta"
                      aria-hidden="true"
                    />
                  )}
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: language toggle, theme toggle, WhatsApp CTA, mobile menu */}
          <div className="flex items-center gap-2 md:gap-2.5 shrink-0">
            <LanguageToggle />
            <ThemeToggle />

            <WhatsAppButton
              size="sm"
              label={isHi ? HI_DICTIONARY.nav.whatsappLabel : undefined}
              message={isHi ? HI_DICTIONARY.nav.whatsappMessage : undefined}
              className="hidden sm:inline-flex h-9 px-3.5 rounded-xl text-sm font-semibold"
            />

            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={isHi ? HI_DICTIONARY.nav.openMenuLabel : "Open navigation menu"}
              aria-expanded={drawerOpen}
              className="md:hidden w-9 h-9 rounded-xl bg-secondary border-border text-foreground active:scale-95 hover:border-primary/40"
            >
              {drawerOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] pointer-events-none overflow-hidden"
        >
          <div
            className="h-full bg-gradient-to-r from-[var(--theme-primary)] to-[var(--theme-primary-end)] transition-[width] duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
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
            <div className="flex items-center justify-between px-2 gap-2">
              <div className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
                {isHi ? HI_DICTIONARY.nav.navigationHeading : "Navigation"}
              </div>
              <div className="flex items-center gap-2">
                <LanguageToggle onSelect={() => setDrawerOpen(false)} />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={isHi ? HI_DICTIONARY.nav.closeMenuLabel : "Close navigation menu"}
                  onClick={() => setDrawerOpen(false)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="space-y-1">
              {DRAWER_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={localizeHref(l.href, locale)}
                  onClick={() => setDrawerOpen(false)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition ${
                    isActivePath(pathname, l.href)
                      ? "bg-terracotta/12 border border-terracotta/30 text-terracotta font-semibold"
                      : "text-foreground/80 hover:bg-secondary"
                  }`}
                >
                  <span className="text-sm">
                    {isHi ? HI_DICTIONARY.nav.links[l.href] ?? l.label : l.label}
                  </span>
                  <span className="text-sm text-muted-foreground">→</span>
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-border">
              <WhatsAppButton
                label={isHi ? HI_DICTIONARY.nav.whatsappLabel : undefined}
                message={isHi ? HI_DICTIONARY.nav.whatsappMessage : undefined}
                onClick={() => setDrawerOpen(false)}
                className="w-full h-10 px-4 rounded-xl text-sm font-semibold"
              />
            </div>
          </div>
        </div>
      )}

      {/* Mobile floating glass dock */}
      <div className="md:hidden fixed bottom-2.5 inset-x-2.5 z-30 pointer-events-none flex justify-center">
        <div
          role="toolbar"
          aria-label="Mobile quick navigation"
          className="pointer-events-auto w-full max-w-[420px] px-1 py-1.5 rounded-2xl bg-card/90 backdrop-blur-xl border border-border shadow-2xl flex items-center justify-between"
        >
          {DOCK_ITEMS.map((it) => (
            <Link
              key={it.href}
              href={localizeHref(it.href, locale)}
              className={`flex-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 transition ${
                isActivePath(pathname, it.href)
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d={it.icon} />
              </svg>
              <span className="text-sm font-medium tracking-tight leading-none">
                {isHi ? HI_DICTIONARY.nav.dockLabels[it.href] ?? it.label : it.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
