import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { cn } from "cn";
import { BRAND_NAME } from "@/lib/brand";
import { PUBLIC_SERVICES } from "@/lib/content/services";
import { IconBadge, ServiceIcon } from "@/components/site/service-icon";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { IllustrationCard, SplitSection } from "@/components/site/split-section";
import { FaqAccordion, type FaqItem } from "@/components/site/faq-accordion";
import { CtaStrip } from "@/components/site/cta-strip";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: `Services | ${BRAND_NAME}`,
  description:
    "Business websites, easy editing controls, blog publishing, Google visibility, smart assistants, booking systems, and ongoing care.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/services",
    siteName: BRAND_NAME,
    title: `Services | ${BRAND_NAME}`,
    description:
      "Business websites, easy editing controls, blog publishing, Google visibility, smart assistants, booking systems, and ongoing care.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Services | ${BRAND_NAME}`,
    description:
      "Business websites, easy editing controls, blog publishing, Google visibility, smart assistants, booking systems, and ongoing care.",
  },
};

const SERVICE_FAQS: FaqItem[] = [
  {
    q: "Can we start with just a website and add more later?",
    a: "Yes, most businesses launch a clean website first. You can add booking tools, blog publishing, or a smart assistant whenever you are ready.",
  },
  {
    q: "Will I be able to edit text and photos myself?",
    a: "Yes, we give you one simple place to manage everything without touching code. You can update headlines, photos, and business hours in minutes.",
  },
  {
    q: "Do I need to write all the website text myself?",
    a: "Not on your own — share rough notes on WhatsApp and we turn them into clear, customer-friendly pages. You review everything on a live preview before launch.",
  },
  {
    q: "Will my website work well on phones and show up on Google?",
    a: "Every page looks great on any screen and loads fast on every phone. We also set up your site so customers find you on Google.",
  },
  {
    q: "What happens if I need changes or help after launch?",
    a: "We keep your site updated, backed up, and protected from spam and hackers. Whenever you want a quick fix or new page, just message us on WhatsApp.",
  },
];

export default function ServicesPage() {
  return (
    <div>
      {/* 1. Hero Header & Quick-Jump Service Strip */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 md:pt-12 md:pb-12 space-y-6">
          <SectionHeader
            as="h1"
            eyebrow="Our Services"
            title="Services that help your business grow"
            intro="Pick what your business needs today and add helpful tools whenever you are ready."
            action={
              <div className="flex flex-wrap items-center gap-2.5">
                <WhatsAppButton
                  message="Hi, I'd like to discuss services for my business."
                  className="h-auto py-2.5 px-5 rounded-xl"
                />
                <Link
                  href="/projects"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "h-auto py-2.5 px-4 rounded-xl bento-card bento-card-interactive text-foreground text-sm font-semibold gap-1.5"
                  )}
                >
                  <span>See our work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/start"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "h-auto py-2.5 px-4 rounded-xl bento-card bento-card-interactive text-foreground text-sm font-semibold gap-1.5"
                  )}
                >
                  <span>Plan your site</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            }
          />

          <nav
            aria-label="Jump to a service"
            className="flex flex-wrap gap-2 animate-hero-up"
            style={{ "--stagger-delay": "120ms" } as CSSProperties}
          >
            {PUBLIC_SERVICES.map((service) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bento-card bento-card-interactive text-sm font-medium text-foreground"
              >
                <ServiceIcon
                  name={service.icon}
                  className="h-4 w-4 text-primary shrink-0"
                />
                <span>{service.title}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* 2. All 7 Services in Exact Order (Alternating Split Cards) */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14 space-y-6 md:space-y-8">
          {PUBLIC_SERVICES.map((service, index) => {
            const serviceNumber = String(index + 1).padStart(2, "0");

            return (
              <Reveal key={service.slug} variant="up">
                <Card
                  id={service.slug}
                  className="scroll-mt-24 gap-0 ring-0 rounded-3xl bento-card p-5 sm:p-7 md:p-8"
                >
                  <SplitSection
                    reverse={index % 2 === 1}
                    visual={
                      <IllustrationCard
                        src={service.illustration}
                        alt={service.illustrationAlt}
                        priority={index === 0}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    }
                  >
                    <div className="flex items-center gap-3">
                      <IconBadge iconName={service.icon} size="lg" />
                      <span className="font-mono text-sm uppercase tracking-widest text-primary">
                        Service {serviceNumber}
                      </span>
                    </div>

                    <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground leading-snug">
                      {service.title}
                    </h2>

                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {service.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2.5 text-sm text-foreground/85"
                        >
                          <CheckCircle2
                            className="h-4 w-4 text-primary shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2">
                      <WhatsAppButton
                        message={service.whatsappMessage}
                        className="h-auto py-2.5 px-5 rounded-xl"
                      />
                    </div>
                  </SplitSection>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 3. Common Questions */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <IconBadge icon={HelpCircle} size="lg" />
              <SectionHeader
                eyebrow="Common Questions"
                title="Simple answers before you message us"
                intro="Everything you need to know about picking and launching the right services."
              />
              <WhatsAppButton
                variant="secondary"
                message="Hi, I have a quick question about your website services."
                className="h-auto py-2.5 px-4 rounded-xl"
              />
            </div>

            <div className="lg:col-span-7">
              <Reveal variant="up" delay={100}>
                <FaqAccordion faqs={SERVICE_FAQS} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Closing WhatsApp CTA Strip */}
      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <CtaStrip
            eyebrow="Not Sure Where to Start?"
            title="Tell us about your business on WhatsApp"
            description="Share what you want customers to do online and we will suggest the simplest setup."
            whatsappMessage="Hi, I'd like help choosing the right website services for my business."
            primaryLabel="Chat on WhatsApp"
            showSecondaryCta
            secondaryLabel="See our work"
            secondaryHref="/projects"
            variant="dark"
          />
        </div>
      </section>
    </div>
  );
}
