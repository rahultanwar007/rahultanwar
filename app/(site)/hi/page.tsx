import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  HelpCircle,
  Layers,
  Sparkles,
} from "lucide-react";
import { cn } from "cn";
import { getHomepageData } from "@/lib/queries/site";
import { HI_DICTIONARY } from "@/lib/i18n/dictionaries";
import { HeroStory } from "@/components/site/hero-story";
import { HandDrawnUnderline } from "@/components/site/hand-drawn-underline";
import { ProjectCard } from "@/components/site/project-card";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { CtaStrip } from "@/components/site/cta-strip";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

const hi = HI_DICTIONARY.home;

export const metadata: Metadata = {
  title: hi.seoTitle,
  description: hi.seoDescription,
  alternates: {
    canonical: "/hi",
    languages: {
      en: "/",
      hi: "/hi",
    },
  },
  openGraph: {
    type: "website",
    locale: "hi_IN",
    url: "/hi",
    title: hi.seoTitle,
    description: hi.seoDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: hi.seoTitle,
    description: hi.seoDescription,
  },
};

export default function HindiHomePage() {
  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 md:pt-12 md:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary border border-border text-sm font-medium text-foreground">
                <Sparkles
                  className="h-4 w-4 text-terracotta shrink-0"
                  aria-hidden="true"
                />
                <span>{hi.eyebrow}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.16]">
                {hi.headlineStart}{" "}
                <span className="relative inline-block font-serif italic font-normal text-terracotta">
                  {hi.headlineAccent}
                  <HandDrawnUnderline variant="curve" />
                </span>{" "}
                {hi.headlineEnd}
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
                {hi.supportingLine}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <WhatsAppButton
                  label={hi.primaryCta}
                  message={hi.primaryCtaMessage}
                  className="h-auto py-3 px-5 rounded-xl"
                />
                <Link
                  href="/hi/projects"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "h-auto py-3 px-5 rounded-xl bento-card bento-card-interactive text-foreground text-sm font-semibold gap-1.5"
                  )}
                >
                  <span>{hi.secondaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
                <Link
                  href="/hi/start"
                  className="inline-flex items-center gap-1.5 font-semibold text-terracotta hover:underline"
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>{hi.tertiaryCta}</span>
                </Link>
                <Link
                  href="/hi/check"
                  className="inline-flex items-center gap-1.5 font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span>{hi.checkLink}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm text-muted-foreground">
                {hi.highlights.map((item) => (
                  <li key={item} className="inline-flex items-center gap-1.5">
                    <CheckCircle2
                      className="h-4 w-4 text-terracotta shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <HeroStory />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Services Overview */}
      <section className="border-b border-border bg-secondary/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-6">
          <SectionHeader
            eyebrow={hi.servicesEyebrow}
            title={hi.servicesTitle}
            intro={hi.servicesIntro}
            action={
              <Link
                href="/hi/services"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-auto py-2.5 px-4 rounded-xl bento-card bento-card-interactive text-foreground text-sm font-semibold gap-1.5"
                )}
              >
                <Layers className="h-4 w-4 text-terracotta" aria-hidden="true" />
                <span>{hi.servicesLink}</span>
              </Link>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {HI_DICTIONARY.services.items.slice(0, 3).map((service, idx) => (
              <Reveal key={service.slug} variant="up" delay={idx * 70}>
                <Card className="h-full gap-0 ring-0 p-5 sm:p-6 rounded-2xl bento-card space-y-2.5">
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Projects */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-8">
          <SectionHeader
            eyebrow={hi.projectsEyebrow}
            title={hi.projectsTitle}
            intro={hi.projectsIntro}
            action={
              <Link
                href="/hi/projects"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-auto py-2.5 px-4 rounded-xl bento-card bento-card-interactive text-foreground text-sm font-semibold gap-1.5"
                )}
              >
                <span>{hi.projectsLink}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
          />

          <Suspense
            fallback={
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">
                <div className="h-72 rounded-3xl bg-muted" />
                <div className="h-72 rounded-3xl bg-muted" />
              </div>
            }
          >
            <FeaturedProjectsGrid />
          </Suspense>
        </div>
      </section>

      {/* 4. 3-Step Process */}
      <section className="border-b border-border bg-secondary/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-8">
          <SectionHeader
            eyebrow={hi.processEyebrow}
            title={hi.processTitle}
            intro={hi.processIntro}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {hi.processSteps.map((step, idx) => (
              <Reveal key={step.step} variant="up" delay={idx * 80}>
                <Card className="h-full gap-0 ring-0 p-5 sm:p-6 rounded-2xl bento-card space-y-3">
                  <div className="font-mono text-sm font-semibold text-terracotta">
                    {step.step}
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQs */}
      <section className="border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-8">
          <SectionHeader
            eyebrow={hi.faqEyebrow}
            title={hi.faqTitle}
            intro={hi.faqIntro}
          />
          <div className="flex items-start gap-3">
            <HelpCircle
              className="h-5 w-5 text-terracotta shrink-0 mt-1 hidden sm:block"
              aria-hidden="true"
            />
            <div className="flex-1">
              <FaqAccordion faqs={[...hi.faqs]} />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Closing CTA */}
      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <CtaStrip
            title={hi.ctaTitle}
            description={hi.ctaDescription}
            whatsappMessage={hi.ctaMessage}
            primaryLabel={hi.primaryCta}
            showSecondaryCta
            secondaryLabel={hi.secondaryCta}
            secondaryHref="/hi/projects"
            variant="dark"
          />
        </div>
      </section>
    </div>
  );
}

async function FeaturedProjectsGrid() {
  const { projects } = await getHomepageData();
  const featured = projects.slice(0, 2);

  if (featured.length === 0) {
    return (
      <Card className="gap-0 ring-0 p-6 rounded-2xl bento-card text-sm text-muted-foreground">
        {HI_DICTIONARY.projects.emptyState}
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {featured.map((project, idx) => (
        <ProjectCard
          key={project.id}
          project={project}
          priority={idx === 0}
        />
      ))}
    </div>
  );
}
