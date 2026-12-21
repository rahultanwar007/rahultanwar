import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Globe, Home } from "lucide-react";
import { cn } from "cn";
import { BRAND_NAME } from "@/lib/brand";
import { BrandLogo } from "@/components/site/brand-logo";
import { HandDrawnUnderline } from "@/components/site/hand-drawn-underline";
import { SplitSection } from "@/components/site/split-section";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: `Page Not Found | ${BRAND_NAME}`,
  description:
    "This page went trekking. Head back home, see our work, or chat with us on WhatsApp.",
};

function TrekkingIllustration() {
  return (
    <div className="rounded-2xl bento-card overflow-hidden p-4 sm:p-5 bg-secondary/30">
      <svg
        viewBox="0 0 640 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-labelledby="trekking-404-title trekking-404-desc"
        className="w-full h-auto block"
      >
        <title id="trekking-404-title">Mountain trail signpost illustration</title>
        <desc id="trekking-404-desc">
          A scenic mountain trail with a wooden signpost pointing back toward the main path.
        </desc>

        <rect
          x="12"
          y="12"
          width="616"
          height="396"
          rx="24"
          fill="var(--theme-surface)"
          stroke="var(--theme-border)"
          strokeWidth="2"
        />

        {/* Sun / Moon disc */}
        <circle
          cx="498"
          cy="106"
          r="34"
          fill="var(--theme-primary-end)"
          fillOpacity="0.18"
        />
        <circle
          cx="498"
          cy="106"
          r="18"
          fill="var(--theme-primary-end)"
          fillOpacity="0.7"
        />

        {/* Distant mountain ridge */}
        <path
          d="M44 316L164 164L254 258L364 128L484 264L596 316H44Z"
          fill="var(--theme-bg)"
          stroke="var(--theme-border)"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Foreground ridge */}
        <path
          d="M72 344L204 224L296 294L426 196L568 344H72Z"
          fill="var(--theme-secondary)"
          stroke="var(--theme-border)"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Winding trail */}
        <path
          d="M286 382C306 348 258 328 292 296C320 270 356 268 348 240"
          stroke="var(--theme-primary-end)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="8 10"
        />

        {/* Trail signpost */}
        <rect
          x="194"
          y="214"
          width="10"
          height="138"
          rx="4"
          fill="var(--theme-fg)"
          fillOpacity="0.82"
        />
        <path
          d="M142 232H256L272 248L256 264H142V232Z"
          fill="var(--theme-primary-end)"
        />
        <path
          d="M158 274H244V302H158L142 288L158 274Z"
          fill="var(--theme-surface)"
          stroke="var(--theme-border)"
          strokeWidth="2"
        />

        {/* Signpost text */}
        <text
          x="160"
          y="253"
          fill="var(--theme-fg-on-primary)"
          fontSize="14"
          fontWeight="700"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          404 TRAIL
        </text>
        <text
          x="166"
          y="293"
          fill="var(--theme-fg)"
          fontSize="13"
          fontWeight="600"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          BASE CAMP
        </text>

        {/* Ground baseline */}
        <line
          x1="44"
          y1="352"
          x2="596"
          y2="352"
          stroke="var(--theme-border)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col w-full text-foreground">
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={`${BRAND_NAME} — Home`}
          className="inline-flex items-center group"
        >
          <BrandLogo size="md" />
          <span className="sr-only">{BRAND_NAME}</span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-terracotta hover:underline transition-colors"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </header>

      <main className="flex-1 flex items-center">
        <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <Card className="gap-0 ring-0 rounded-3xl bento-card p-6 sm:p-8 md:p-10">
            <SplitSection visual={<TrekkingIllustration />}>
              <div>
                <Badge
                  variant="outline"
                  className="h-auto px-3 py-1 rounded-full bg-primary/10 border-primary/25 text-primary text-sm font-medium"
                >
                  404 · Off the trail
                </Badge>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-foreground">
                This page{" "}
                <HandDrawnUnderline className="text-terracotta">
                  went trekking
                </HandDrawnUnderline>
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
                Looks like this trail ran out of signal. Head back to base camp,
                explore our work, or message us on WhatsApp.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <WhatsAppButton
                  size="lg"
                  message="Hi, I was browsing your website and would like to chat about my business."
                  className="h-auto py-3 px-6 rounded-xl shadow-lg shadow-primary/15"
                />
                <Link
                  href="/projects"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-auto py-3 px-5 rounded-xl bento-card bento-card-interactive text-foreground text-sm font-semibold gap-1.5"
                  )}
                >
                  <span>See our work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 border-t border-border/70 text-sm">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 font-semibold text-primary hover:text-terracotta hover:underline transition-colors"
                >
                  <Home className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Home</span>
                </Link>
                <Link
                  href="/start"
                  className="inline-flex items-center gap-1.5 font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Compass className="h-4 w-4 text-terracotta" aria-hidden="true" />
                  <span>Plan your site</span>
                </Link>
                <Link
                  href="/check"
                  className="inline-flex items-center gap-1.5 font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Globe className="h-4 w-4 text-terracotta" aria-hidden="true" />
                  <span>Check your website</span>
                </Link>
              </div>
            </SplitSection>
          </Card>
        </div>
      </main>
    </div>
  );
}
