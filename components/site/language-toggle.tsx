"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getAlternateLocalePath, getLocaleFromPathname } from "@/lib/i18n/config";

export function LanguageToggle({
  onSelect,
  className = "",
}: {
  onSelect?: () => void;
  className?: string;
}) {
  const pathname = usePathname() || "/";
  const currentLocale = getLocaleFromPathname(pathname);
  const alternate = getAlternateLocalePath(pathname);

  useEffect(() => {
    document.documentElement.lang = currentLocale;
  }, [currentLocale]);

  const label = alternate.targetLocale === "hi" ? "हिन्दी" : "EN";
  const ariaLabel =
    alternate.targetLocale === "hi"
      ? "Switch language to Hindi (हिन्दी)"
      : "Switch language to English";

  return (
    <Link
      href={alternate.href}
      hrefLang={alternate.targetLocale}
      aria-label={ariaLabel}
      onClick={onSelect}
      className={`inline-flex items-center justify-center h-9 px-2.5 rounded-xl bg-secondary border border-border text-sm font-semibold text-foreground hover:border-primary/40 hover:bg-card transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring whitespace-nowrap ${className}`}
    >
      {label}
    </Link>
  );
}
