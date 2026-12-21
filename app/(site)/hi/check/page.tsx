import type { Metadata } from "next";
import {
  Lock,
  MessageCircle,
  Search,
  Smartphone,
  Zap,
} from "lucide-react";
import { HI_DICTIONARY } from "@/lib/i18n/dictionaries";
import { SectionHeader } from "@/components/site/section-header";
import { IconBadge } from "@/components/site/service-icon";
import { HealthCheckForm } from "@/components/site/health-check-form";
import { CtaStrip } from "@/components/site/cta-strip";
import { Card } from "@/components/ui/card";

const hi = HI_DICTIONARY.check;

export const metadata: Metadata = {
  title: hi.seoTitle,
  description: hi.seoDescription,
  alternates: {
    canonical: "/hi/check",
    languages: {
      en: "/check",
      hi: "/hi/check",
    },
  },
  openGraph: {
    type: "website",
    locale: "hi_IN",
    url: "/hi/check",
    title: hi.seoTitle,
    description: hi.seoDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: hi.seoTitle,
    description: hi.seoDescription,
  },
};

const CHECK_ICONS = [Zap, Lock, Search, Smartphone, MessageCircle] as const;

export default function HindiCheckPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <SectionHeader
            as="h1"
            eyebrow={hi.eyebrow}
            title={hi.title}
            intro={hi.intro}
            className="mb-8"
          />

          <Card className="gap-0 ring-0 rounded-3xl bento-card p-5 sm:p-8">
            <HealthCheckForm />
          </Card>
        </div>
      </section>

      <section className="border-b border-border bg-secondary/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <SectionHeader
            eyebrow={hi.whatWeCheckEyebrow}
            title={hi.whatWeCheckTitle}
            intro={hi.whatWeCheckIntro}
            className="mb-8"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {hi.checks.map((check, idx) => (
              <Card
                key={check.title}
                className="gap-0 ring-0 p-5 rounded-2xl bento-card space-y-3"
              >
                <IconBadge icon={CHECK_ICONS[idx] ?? Zap} size="md" />
                <h2 className="font-display text-base font-bold text-foreground">
                  {check.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {check.description}
                </p>
              </Card>
            ))}
          </div>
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
          />
        </div>
      </section>
    </div>
  );
}
