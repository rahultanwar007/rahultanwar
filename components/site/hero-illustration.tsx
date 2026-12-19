import Image from "next/image";
import { cn } from "cn";
import heroLight from "@/components/svg/hero-light.svg";
import heroDark from "@/components/svg/hero-dark.svg";

export interface HeroIllustrationProps {
  className?: string;
}

const HERO_ALT =
  "How your website brings customers: customers find you on Google, love your website, and send enquiries on WhatsApp";

/** Renders the framed Studio Artboard hero illustration with responsive light and dark SVG variants. */
export function HeroIllustration({ className }: HeroIllustrationProps) {
  return (
    <div
      className={cn(
        "w-full max-w-2xl mx-auto lg:max-w-none animate-hero-visual",
        className
      )}
    >
      <div className="relative rounded-2xl sm:rounded-3xl bento-card overflow-hidden p-2 sm:p-3.5 shadow-xl shadow-black/5 dark:shadow-black/30">
        {/* Corner registration marks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 left-2 font-mono text-sm leading-none text-terracotta/45 select-none"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 right-2 font-mono text-sm leading-none text-terracotta/45 select-none"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 left-2 font-mono text-sm leading-none text-terracotta/45 select-none"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 right-2 font-mono text-sm leading-none text-terracotta/45 select-none"
        >
          +
        </span>

        {/* Studio Artboard top bar */}
        <div className="flex items-center justify-between gap-2 px-3 pb-2 mb-1.5 border-b border-border/70 font-mono text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-terracotta" />
            <span className="h-2 w-2 rounded-full bg-border" />
            <span className="h-2 w-2 rounded-full bg-border" />
          </div>
          <span className="truncate">
            01 Google → 02 Website → 03 WhatsApp
          </span>
        </div>

        {/* Theme-aware SVG artwork */}
        <div className="lg:animate-hero-float">
          <Image
            src={heroLight}
            alt={HERO_ALT}
            unoptimized
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="block dark:hidden w-full h-auto select-none"
          />
          <Image
            src={heroDark}
            alt={HERO_ALT}
            unoptimized
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="hidden dark:block w-full h-auto select-none"
          />
        </div>
      </div>
    </div>
  );
}
