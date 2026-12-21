"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { WifiOff } from "lucide-react";
import { getLocaleFromPathname } from "@/lib/i18n/config";
import { HI_DICTIONARY } from "@/lib/i18n/dictionaries";

export function PwaRegister() {
  const pathname = usePathname() || "/";
  const locale = getLocaleFromPathname(pathname);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/", updateViaCache: "none" })
        .catch(() => {
          // Ignore registration failures in unsupported or private modes
        });
    }

    const syncStatus = () => {
      setIsOffline(!navigator.onLine);
    };

    syncStatus();
    window.addEventListener("online", syncStatus);
    window.addEventListener("offline", syncStatus);
    return () => {
      window.removeEventListener("online", syncStatus);
      window.removeEventListener("offline", syncStatus);
    };
  }, []);

  if (!isOffline) {
    return null;
  }

  const message =
    locale === "hi"
      ? HI_DICTIONARY.offline.bannerText
      : "You are offline. Pages and messages will reconnect automatically when your internet returns.";

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-16 inset-x-0 z-30 px-4 py-2 pointer-events-none flex justify-center"
    >
      <div className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-card/95 backdrop-blur-xl border border-border shadow-lg text-sm font-medium text-foreground">
        <WifiOff className="h-4 w-4 text-terracotta shrink-0" aria-hidden="true" />
        <span>{message}</span>
      </div>
    </div>
  );
}
