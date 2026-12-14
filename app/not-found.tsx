import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import { cn } from "cn";
import { BRAND_NAME } from "@/lib/brand";
import { BrandLogo } from "@/components/site/brand-logo";
import { IllustrationCard, SplitSection } from "@/components/site/split-section";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: `Page Not Found | ${BRAND_NAME}`,
  description:
    "We could not find that page. Head back home, see our work, or chat with us on WhatsApp.",
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col w-full text-foreground">
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={`${BRAND_NAME} — Home`}
          className="inline-flex items-center group"
        >
          <BrandLogo size="md" preload />
          <span className="sr-only">{BRAND_NAME}</span>
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </header>

      <main className="flex-1 flex items-center">
        <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <Card className="gap-0 ring-0 rounded-3xl bento-card p-6 sm:p-8 md:p-10">
            <SplitSection
              visual={
                <IllustrationCard
                  src="/images/service-business-websites.svg"
                  alt="Business website preview illustration"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              }
            >
              <div>
                <Badge
                  variant="outline"
                  className="h-auto px-3 py-1 rounded-full bg-primary/10 border-primary/25 text-primary text-sm font-medium"
                >
                  404 · Page Not Found
                </Badge>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-foreground">
                We could not find that page
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
                The link may have moved or been mistyped. Head back home, see
                our work, or message us on WhatsApp.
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
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-primary hover:underline"
                >
                  <Home className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Home</span>
                </Link>
              </div>
            </SplitSection>
          </Card>
        </div>
      </main>
    </div>
  );
}
