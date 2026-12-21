"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl, isExternalWhatsAppUrl } from "@/lib/whatsapp";
import { getContextualWhatsApp } from "@/lib/whatsapp-context";

export function FloatingWhatsApp() {
  const pathname = usePathname() || "/";
  const context = getContextualWhatsApp(pathname);
  const href = getWhatsAppUrl(context.message);
  const external = isExternalWhatsAppUrl(href);

  const mobileBarClasses =
    "pointer-events-auto w-full max-w-[420px] min-h-11 px-4 py-2.5 rounded-2xl bg-emerald-700 text-white hover:bg-emerald-600 shadow-lg shadow-emerald-700/25 active:scale-[0.98] transition flex items-center justify-between gap-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  const desktopClasses =
    "hidden md:flex fixed z-30 md:bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] md:right-6 h-14 w-14 rounded-full bg-emerald-700 text-white hover:bg-emerald-600 hover:scale-105 floating-wa-pulse shadow-lg shadow-emerald-700/25 active:scale-95 transition items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  const mobileContent = (
    <>
      <span className="inline-flex items-center gap-2 min-w-0">
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="truncate">{context.label}</span>
      </span>
      <span className="inline-flex items-center gap-1 shrink-0 text-sm opacity-95">
        <span>WhatsApp</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </>
  );

  const desktopContent = (
    <>
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="sr-only">{context.label}</span>
    </>
  );

  return (
    <>
      <div className="fixed md:hidden z-30 bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] inset-x-3 pointer-events-none flex justify-center">
        {external ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            data-wa-context="floating_bar"
            aria-label={context.label}
            className={mobileBarClasses}
          >
            {mobileContent}
          </a>
        ) : (
          <Link
            href={href}
            data-wa-context="floating_bar"
            aria-label={context.label}
            className={mobileBarClasses}
          >
            {mobileContent}
          </Link>
        )}
      </div>

      {external ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          data-wa-context="floating_button"
          aria-label={context.label}
          title={context.label}
          className={desktopClasses}
        >
          {desktopContent}
        </a>
      ) : (
        <Link
          href={href}
          data-wa-context="floating_button"
          aria-label={context.label}
          title={context.label}
          className={desktopClasses}
        >
          {desktopContent}
        </Link>
      )}
    </>
  );
}
