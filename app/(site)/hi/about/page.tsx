import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { cn } from "cn";
import { HI_DICTIONARY } from "@/lib/i18n/dictionaries";
import { IconBadge } from "@/components/site/service-icon";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { CtaStrip } from "@/components/site/cta-strip";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

const hi = HI_DICTIONARY.about;

export const metadata: Metadata = {
  title: hi.seoTitle,
  description: hi.seoDescription,
  alternates: {
    canonical: "/hi/about",
    languages: {
      en: "/about",
      hi: "/hi/about",
    },
  },
  openGraph: {
    type: "website",
    locale: "hi_IN",
    url: "/hi/about",
    title: hi.seoTitle,
    description: hi.seoDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: hi.seoTitle,
    description: hi.seoDescription,
  },
};

const PRINCIPLE_ICONS = [UserCheck, Sparkles, ShieldCheck] as const;

export default function HindiAboutPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 md:pt-14 md:pb-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary border border-border text-sm font-medium text-foreground">
            <MapPin className="h-4 w-4 text-terracotta shrink-0" aria-hidden="true" />
            <span>{hi.locationLabel}</span>
          </div>

          <SectionHeader
            as="h1"
            eyebrow={hi.eyebrow}
            title={hi.title}
            intro={hi.intro}
            action={
              <div className="flex flex-wrap items-center gap-2.5">
                <WhatsAppButton
                  label={HI_DICTIONARY.home.primaryCta}
                  message={hi.ctaMessage}
                  className="h-auto py-2.5 px-5 rounded-xl"
                />
                <Link
                  href="/hi/projects"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "h-auto py-2.5 px-4 rounded-xl bento-card bento-card-interactive text-foreground text-sm font-semibold gap-1.5"
                  )}
                >
                  <span>{HI_DICTIONARY.home.secondaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            }
          />
        </div>
      </section>

      <section className="border-b border-border bg-secondary/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-8">
          <SectionHeader
            eyebrow={hi.principlesEyebrow}
            title={hi.principlesTitle}
            intro={hi.principlesIntro}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {hi.principles.map((item, idx) => (
              <Reveal key={item.title} variant="up" delay={idx * 80}>
                <Card className="h-full gap-0 ring-0 p-6 rounded-2xl bento-card space-y-3">
                  <IconBadge icon={PRINCIPLE_ICONS[idx] ?? Sparkles} size="lg" />
                  <h2 className="font-display text-lg font-bold text-foreground">
                    {item.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-6">
          <SectionHeader
            eyebrow={hi.highlightsEyebrow}
            title={hi.highlightsTitle}
          />

          <Card className="gap-0 ring-0 p-6 rounded-3xl bento-card">
            <ul className="space-y-3">
              {hi.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-foreground/90"
                >
                  <CheckCircle2
                    className="h-5 w-5 text-terracotta shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <CtaStrip
            title={hi.ctaTitle}
            description={hi.ctaDescription}
            whatsappMessage={hi.ctaMessage}
            primaryLabel={HI_DICTIONARY.home.primaryCta}
            showSecondaryCta
            secondaryLabel={HI_DICTIONARY.home.secondaryCta}
            secondaryHref="/hi/projects"
            variant="dark"
          />
        </div>
      </section>
    </div>
  );
}
