import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { cn } from "cn";

export interface CtaStripProps {
  eyebrow?: string;
  title: string;
  description?: string;
  whatsappMessage?: string;
  primaryLabel?: string;
  showSecondaryCta?: boolean;
  secondaryLabel?: string;
  secondaryHref?: string;
  variant?: "dark" | "subtle";
  className?: string;
}

export function CtaStrip({
  eyebrow = "Quick WhatsApp Chat",
  title,
  description,
  whatsappMessage = "Hi, I'd like to discuss a website for my business.",
  primaryLabel = "Chat on WhatsApp",
  showSecondaryCta = true,
  secondaryLabel = "See our work",
  secondaryHref = "/projects",
  variant = "dark",
  className,
}: CtaStripProps) {
  const isDark = variant === "dark";

  return (
    <Reveal variant="scale">
      <div
        className={cn(
          "p-6 sm:p-8 rounded-3xl flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-8",
          isDark
            ? "bg-gradient-to-br from-[var(--theme-dark-surface)] via-[var(--theme-dark-surface)] to-[color-mix(in_srgb,var(--theme-dark-accent)_16%,var(--theme-dark-surface))] text-[var(--theme-dark-fg)] border border-[var(--theme-dark-border)] shadow-2xl"
            : "bento-card border-primary/20 bg-primary/5 text-foreground",
          className
        )}
      >
        <div className="space-y-1.5 max-w-xl">
          {eyebrow && (
            <div
              className={cn(
                "inline-flex items-center gap-1.5 font-mono text-sm",
                isDark ? "text-[var(--theme-dark-accent)]" : "text-primary"
              )}
            >
              <span
                className={cn(
                  "w-1.5 h-1.5 rounded-full animate-pulse",
                  isDark ? "bg-[var(--theme-dark-accent)]" : "bg-primary"
                )}
                aria-hidden="true"
              />
              <span>{eyebrow}</span>
            </div>
          )}
          <h2 className="font-display text-xl md:text-2xl font-bold leading-snug">
            {title}
          </h2>
          {description && (
            <p
              className={cn(
                "text-sm sm:text-base leading-relaxed",
                isDark ? "text-[var(--theme-dark-fg)]/75" : "text-muted-foreground"
              )}
            >
              {description}
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
          <WhatsAppButton
            message={whatsappMessage}
            label={primaryLabel}
            size="lg"
            className={cn(
              "h-auto py-3 px-5 rounded-xl text-sm font-semibold",
              isDark &&
                "bg-[var(--theme-dark-accent)] text-[var(--theme-dark-bg)] hover:opacity-90"
            )}
          />

          {showSecondaryCta && (
            <Link
              href={secondaryHref}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "group h-auto py-3 px-5 rounded-xl text-sm font-semibold gap-1.5",
                isDark
                  ? "bg-transparent border-[var(--theme-dark-border)] text-[var(--theme-dark-fg)] hover:bg-white/10 hover:text-[var(--theme-dark-fg)]"
                  : "bento-card bento-card-interactive text-foreground"
              )}
            >
              <span>{secondaryLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>
      </div>
    </Reveal>
  );
}
