import type { Metadata } from "next";
import { Suspense } from "react";
import { HI_DICTIONARY } from "@/lib/i18n/dictionaries";
import { SectionHeader } from "@/components/site/section-header";
import { SiteConfigurator } from "@/components/site/configurator/site-configurator";
import { CtaStrip } from "@/components/site/cta-strip";
import { Card } from "@/components/ui/card";

const hi = HI_DICTIONARY.start;

export const metadata: Metadata = {
  title: hi.seoTitle,
  description: hi.seoDescription,
  alternates: {
    canonical: "/hi/start",
    languages: {
      en: "/start",
      hi: "/hi/start",
    },
  },
  openGraph: {
    type: "website",
    locale: "hi_IN",
    url: "/hi/start",
    title: hi.seoTitle,
    description: hi.seoDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: hi.seoTitle,
    description: hi.seoDescription,
  },
};

function ConfiguratorFallback() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
      <Card className="lg:col-span-7 gap-0 ring-0 rounded-3xl bento-card p-6 sm:p-8 min-h-[420px] flex items-center justify-center">
        <p className="text-sm text-muted-foreground">
          वेबसाइट प्लानर लोड हो रहा है...
        </p>
      </Card>
      <div className="lg:col-span-5 flex justify-center">
        <div className="w-full max-w-[310px] h-[560px] rounded-[2.25rem] border-4 border-border bg-card animate-pulse" />
      </div>
    </div>
  );
}

export default function HindiStartPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14 space-y-8">
          <SectionHeader
            as="h1"
            eyebrow={hi.eyebrow}
            title={hi.title}
            intro={hi.intro}
          />

          <Suspense fallback={<ConfiguratorFallback />}>
            <SiteConfigurator />
          </Suspense>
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
