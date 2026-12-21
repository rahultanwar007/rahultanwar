import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, WifiOff } from "lucide-react";
import { cn } from "cn";
import { BRAND_NAME } from "@/lib/brand";
import { HI_DICTIONARY } from "@/lib/i18n/dictionaries";
import { OfflineRetryButton } from "@/components/site/offline-retry-button";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: `Offline | ${BRAND_NAME}`,
  description:
    "You appear to be offline. Reconnect to the internet and try again.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OfflinePage() {
  const hi = HI_DICTIONARY.offline;

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-24">
      <Card className="gap-0 ring-0 rounded-3xl bento-card p-6 sm:p-10 text-center space-y-6">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-secondary border border-border flex items-center justify-center">
          <WifiOff className="h-7 w-7 text-terracotta" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <p className="font-mono text-sm uppercase tracking-widest text-terracotta">
            Offline · {hi.eyebrow}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
            You&apos;re currently offline
          </h1>
          <p className="text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
            No worries — once your connection is back, tap below to reload this
            page.
          </p>
        </div>

        <div className="rounded-2xl bg-secondary/50 border border-border p-4 text-sm text-muted-foreground space-y-1 max-w-lg mx-auto">
          <p className="font-semibold text-foreground">{hi.title}</p>
          <p>{hi.description}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <OfflineRetryButton label="Try again" />
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-11 px-5 rounded-xl bento-card bento-card-interactive text-foreground text-sm font-semibold gap-2"
            )}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </Card>
    </section>
  );
}
