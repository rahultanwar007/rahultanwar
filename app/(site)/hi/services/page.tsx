import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "cn";
import { PUBLIC_SERVICES } from "@/lib/content/services";
import { HI_DICTIONARY } from "@/lib/i18n/dictionaries";
import { SectionHeader } from "@/components/site/section-header";
import { ServiceIcon } from "@/components/site/service-icon";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { CtaStrip } from "@/components/site/cta-strip";
import { Reveal } from "@/components/site/reveal";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

const hi = HI_DICTIONARY.services;

export const metadata: Metadata = {
  title: hi.seoTitle,
  description: hi.seoDescription,
  alternates: {
    canonical: "/hi/services",
    languages: {
      en: "/services",
      hi: "/hi/services",
    },
  },
  openGraph: {
    type: "website",
    locale: "hi_IN",
    url: "/hi/services",
    title: hi.seoTitle,
    description: hi.seoDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: hi.seoTitle,
    description: hi.seoDescription,
  },
};

export default function HindiServicesPage() {
  const iconBySlug = new Map(
    PUBLIC_SERVICES.map((service) => [service.slug, service.icon])
  );

  return (
    <div>
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 md:pt-12 md:pb-12">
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
                  href="/hi/start"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "h-auto py-2.5 px-4 rounded-xl bento-card bento-card-interactive text-foreground text-sm font-semibold gap-1.5"
                  )}
                >
                  <span>{HI_DICTIONARY.home.tertiaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            }
          />
        </div>
      </section>

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {hi.items.map((service, idx) => (
              <Reveal key={service.slug} variant="up" delay={idx * 60}>
                <Card
                  id={service.slug}
                  className="h-full gap-0 ring-0 p-6 rounded-3xl bento-card space-y-4 scroll-mt-24"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-secondary border border-border flex items-center justify-center shrink-0">
                      <ServiceIcon
                        name={iconBySlug.get(service.slug) ?? "Globe"}
                        className="h-5 w-5 text-terracotta"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <h2 className="font-display text-xl font-bold text-foreground">
                        {service.title}
                      </h2>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2 pt-2 border-t border-border">
                    {service.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2 text-sm text-foreground/90"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-terracotta shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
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
