import type { Metadata } from "next";
import { Suspense } from "react";
import { BRAND_NAME } from "@/lib/brand";
import { SectionHeader } from "@/components/site/section-header";
import { SiteConfigurator } from "@/components/site/configurator/site-configurator";
import { CtaStrip } from "@/components/site/cta-strip";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: `Plan Your Website | ${BRAND_NAME}`,
  description:
    "Pick your business type, colour mood, and features to preview your website on a phone and share your plan on WhatsApp.",
  alternates: {
    canonical: "/start",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/start",
    siteName: BRAND_NAME,
    title: `Plan Your Website | ${BRAND_NAME}`,
    description:
      "Pick your business type, colour mood, and features to preview your website on a phone.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Plan Your Website | ${BRAND_NAME}`,
    description:
      "Pick your business type, colour mood, and features to preview your website on a phone.",
  },
};

function ConfiguratorFallback() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
      <Card className="lg:col-span-7 gap-0 ring-0 rounded-3xl bento-card p-6 sm:p-8 min-h-[420px] flex items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Loading website planner...
        </p>
      </Card>
      <div className="lg:col-span-5 flex justify-center">
        <div className="w-full max-w-[310px] h-[560px] rounded-[2.25rem] border-4 border-border bg-card animate-pulse" />
      </div>
    </div>
  );
}

export default function StartConfiguratorPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14 space-y-8">
          <SectionHeader
            as="h1"
            eyebrow="Site Planner"
            title="Plan your website in four steps"
            intro="Pick your business type, colour mood, and features to preview your site on a phone."
          />

          <Suspense fallback={<ConfiguratorFallback />}>
            <SiteConfigurator />
          </Suspense>
        </div>
      </section>

      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <CtaStrip
            title="Prefer to just talk it through?"
            description="Message us on WhatsApp and we will suggest the simplest setup for your business."
            whatsappMessage="Hi, I'd like help planning a website for my business."
          />
        </div>
      </section>
    </div>
  );
}
