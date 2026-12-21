"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const IGNORED_PREFIXES = [
  "/admin",
  "/api",
  "/_next",
  "/theme-effects",
  "/offline",
];

function isPathIgnored(pathname: string): boolean {
  return IGNORED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

function isBrowserOptedOut(): boolean {
  if (typeof navigator === "undefined") return true;
  const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean })
    .globalPrivacyControl;
  return navigator.doNotTrack === "1" || gpc === true;
}

function sendAnalyticsEvent(payload: Record<string, string>) {
  if (typeof window === "undefined" || isBrowserOptedOut()) return;

  const body = JSON.stringify(payload);
  try {
    if (typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon("/api/collect", blob)) {
        return;
      }
    }
  } catch {
    // Fall back to fetch
  }

  void fetch("/api/collect", {
    method: "POST",
    body,
    headers: { "Content-Type": "application/json" },
    keepalive: true,
  }).catch(() => {
    // Analytics must never interrupt user navigation
  });
}

function isWhatsAppHref(href: string): boolean {
  const lower = href.toLowerCase();
  return (
    lower.includes("wa.me/") ||
    lower.includes("api.whatsapp.com/") ||
    lower.startsWith("whatsapp://")
  );
}

export function AnalyticsTracker() {
  const pathname = usePathname() || "/";
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || isPathIgnored(pathname)) return;
    if (lastTrackedPathRef.current === pathname) return;
    lastTrackedPathRef.current = pathname;

    sendAnalyticsEvent({
      type: "pageview",
      path: pathname,
      referrer: typeof document !== "undefined" ? document.referrer || "" : "",
    });
  }, [pathname]);

  useEffect(() => {
    function handleDocumentClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      const waContext = anchor.getAttribute("data-wa-context");
      if (!waContext && !isWhatsAppHref(href)) return;

      const currentPath =
        (typeof window !== "undefined" ? window.location.pathname : pathname) ||
        "/";
      if (isPathIgnored(currentPath)) return;

      sendAnalyticsEvent({
        type: "whatsapp_click",
        path: currentPath,
        context: waContext || "link",
      });
    }

    document.addEventListener("click", handleDocumentClick, { passive: true });
    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
  }, [pathname]);

  return null;
}
