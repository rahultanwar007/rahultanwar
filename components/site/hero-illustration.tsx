import Image from "next/image";
import { cn } from "cn";
import heroLight from "@/components/svg/hero-light.svg";
import heroDark from "@/components/svg/hero-dark.svg";

export interface HeroIllustrationProps {
  className?: string;
}

const HERO_ALT =
  "How your website brings customers: customers find you on Google, love your website, and send enquiries on WhatsApp";

/** Renders the theme-aware hero illustration with responsive light and dark SVG variants. */
export function HeroIllustration({ className }: HeroIllustrationProps) {
  return (
    <div
      className={cn(
        "w-full max-w-2xl mx-auto lg:max-w-none animate-hero-visual",
        className
      )}
    >
      <div className="animate-hero-float">
        <Image
          src={heroLight}
          alt={HERO_ALT}
          unoptimized
          loading="eager"
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="block dark:hidden w-full h-auto select-none"
        />
        <Image
          src={heroDark}
          alt={HERO_ALT}
          unoptimized
          loading="eager"
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="hidden dark:block w-full h-auto select-none"
        />
      </div>
    </div>
  );
}
