import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl, isExternalWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const href = getWhatsAppUrl(
    "Hi, I'd like to discuss a website for my business."
  );
  const external = isExternalWhatsAppUrl(href);

  const classes =
    "fixed z-30 bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] right-4 md:bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))] md:right-6 h-12 w-12 md:h-14 md:w-14 rounded-full bg-emerald-700 text-white hover:bg-emerald-600 hover:scale-105 floating-wa-pulse shadow-lg shadow-emerald-700/25 active:scale-95 transition flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  const content = (
    <>
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="sr-only">Chat on WhatsApp</span>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={href}
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className={classes}
    >
      {content}
    </Link>
  );
}
