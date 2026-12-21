export type Locale = "en" | "hi";

export const SUPPORTED_LOCALES = ["en", "hi"] as const;
export const DEFAULT_LOCALE: Locale = "en";

export const HI_ROUTES = [
  "/",
  "/projects",
  "/services",
  "/start",
  "/check",
  "/blog",
  "/about",
  "/contact",
] as const;

const HI_ROUTE_SET = new Set<string>(HI_ROUTES);

function splitHref(href: string): { path: string; suffix: string } {
  const hashIndex = href.indexOf("#");
  const queryIndex = href.indexOf("?");
  let cutIndex = -1;
  if (hashIndex !== -1 && queryIndex !== -1) {
    cutIndex = Math.min(hashIndex, queryIndex);
  } else {
    cutIndex = Math.max(hashIndex, queryIndex);
  }

  if (cutIndex === -1) {
    return { path: href, suffix: "" };
  }

  return {
    path: href.slice(0, cutIndex) || "/",
    suffix: href.slice(cutIndex),
  };
}

function normalizePath(pathname: string): string {
  const { path } = splitHref(pathname || "/");
  if (path === "/" || path === "") return "/";
  return path.replace(/\/+$/, "") || "/";
}

export function getLocaleFromPathname(pathname: string): Locale {
  const normalized = normalizePath(pathname);
  if (normalized === "/hi" || normalized.startsWith("/hi/")) {
    return "hi";
  }
  return "en";
}

export function stripLocalePrefix(pathname: string): string {
  const normalized = normalizePath(pathname);
  if (normalized === "/hi") return "/";
  if (normalized.startsWith("/hi/")) {
    return normalized.slice("/hi".length) || "/";
  }
  return normalized;
}

export function localizeHref(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//")) {
    return href;
  }

  const { path, suffix } = splitHref(href);
  const basePath = stripLocalePrefix(path);

  if (locale === "en") {
    return `${basePath}${suffix}`;
  }

  if (HI_ROUTE_SET.has(basePath)) {
    const prefixed = basePath === "/" ? "/hi" : `/hi${basePath}`;
    return `${prefixed}${suffix}`;
  }

  return `${basePath}${suffix}`;
}

export function getAlternateLocalePath(pathname: string): {
  targetLocale: Locale;
  href: string;
} {
  const currentLocale = getLocaleFromPathname(pathname);
  const normalized = normalizePath(pathname);

  if (currentLocale === "hi") {
    const stripped = stripLocalePrefix(normalized);
    return { targetLocale: "en", href: stripped };
  }

  if (HI_ROUTE_SET.has(normalized)) {
    return {
      targetLocale: "hi",
      href: normalized === "/" ? "/hi" : `/hi${normalized}`,
    };
  }

  if (normalized.startsWith("/projects/")) {
    return { targetLocale: "hi", href: "/hi/projects" };
  }
  if (normalized.startsWith("/blog/")) {
    return { targetLocale: "hi", href: "/hi/blog" };
  }
  if (normalized.startsWith("/check/")) {
    return { targetLocale: "hi", href: "/hi/check" };
  }

  return { targetLocale: "hi", href: "/hi" };
}
