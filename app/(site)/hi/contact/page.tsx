import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  HelpCircle,
  Mail,
  MessageCircle,
} from "lucide-react";
import { cn } from "cn";
import { ContactForm, CopyEmailCard } from "@/components/site/contact-form";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { SectionHeader } from "@/components/site/section-header";
import { IconBadge } from "@/components/site/service-icon";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { getSiteSettings } from "@/lib/queries/site";
import { getBookingUrl } from "@/lib/booking";
import { HI_DICTIONARY } from "@/lib/i18n/dictionaries";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { env, SITE_EMAIL } from "@/lib/env";
import { CONTACT_EMAIL } from "@/lib/brand";

const hi = HI_DICTIONARY.contact;

export const metadata: Metadata = {
  title: hi.seoTitle,
  description: hi.seoDescription,
  alternates: {
    canonical: "/hi/contact",
    languages: {
      en: "/contact",
      hi: "/hi/contact",
    },
  },
  openGraph: {
    type: "website",
    locale: "hi_IN",
    url: "/hi/contact",
    title: hi.seoTitle,
    description: hi.seoDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: hi.seoTitle,
    description: hi.seoDescription,
  },
};

export default async function HindiContactPage({
  searchParams,
}: {
  searchParams?: Promise<{ type?: string }>;
}) {
  const settings = await getSiteSettings();
  const contactEmail =
    env.NEXT_EMAIL || settings?.email || SITE_EMAIL || CONTACT_EMAIL;
  const bookingUrl = getBookingUrl();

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
                  message={hi.whatsappPrefill}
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

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14 space-y-8 md:space-y-10">
          <div className="space-y-5">
            <SectionHeader
              eyebrow={hi.choicesEyebrow}
              title={hi.choicesTitle}
              intro={hi.choicesIntro}
            />

            <div
              className={cn(
                "grid grid-cols-1 gap-4 md:gap-5",
                bookingUrl ? "md:grid-cols-3" : "md:grid-cols-2"
              )}
            >
              <Card className="gap-0 ring-0 p-5 sm:p-6 rounded-2xl bento-card flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <IconBadge icon={MessageCircle} size="md" />
                  <h2 className="font-display text-lg font-bold text-foreground">
                    {hi.whatsappTitle}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {hi.whatsappDesc}
                  </p>
                </div>
                <WhatsAppButton
                  label={hi.whatsappButton}
                  message={hi.whatsappPrefill}
                  className="w-full h-11 rounded-xl"
                />
              </Card>

              {bookingUrl ? (
                <Card className="gap-0 ring-0 p-5 sm:p-6 rounded-2xl bento-card flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <IconBadge icon={Calendar} size="md" />
                    <h2 className="font-display text-lg font-bold text-foreground">
                      {hi.bookTitle}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {hi.bookDesc}
                    </p>
                  </div>
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "w-full h-11 rounded-xl bento-card bento-card-interactive text-foreground text-sm font-semibold gap-1.5"
                    )}
                  >
                    <span>{hi.bookButton}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Card>
              ) : null}

              <Card className="gap-0 ring-0 p-5 sm:p-6 rounded-2xl bento-card flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <IconBadge icon={Mail} size="md" />
                  <h2 className="font-display text-lg font-bold text-foreground">
                    {hi.formTitle}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {hi.formDesc}
                  </p>
                </div>
                <a
                  href="#write-message"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "w-full h-11 rounded-xl bento-card bento-card-interactive text-foreground text-sm font-semibold gap-1.5"
                  )}
                >
                  <span>{hi.formButton}</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </Card>
            </div>
          </div>

          <div
            id="write-message"
            className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
          >
            <Card className="lg:col-span-7 gap-0 ring-0 p-6 sm:p-8 rounded-3xl bento-card space-y-6">
              <div className="space-y-1.5">
                <h2 className="font-display text-xl font-bold text-foreground">
                  {hi.writeMessageHeading}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {hi.writeMessageSub}
                </p>
              </div>
              <Suspense
                fallback={
                  <div className="h-72 rounded-2xl bg-muted animate-pulse" />
                }
              >
                <HindiContactFormWrapper searchParams={searchParams} />
              </Suspense>
            </Card>

            <div className="lg:col-span-5 space-y-4">
              <CopyEmailCard email={contactEmail} />
            </div>
          </div>
        </div>
      </section>

      <section>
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
    </div>
  );
}

async function HindiContactFormWrapper({
  searchParams,
}: {
  searchParams?: Promise<{ type?: string }>;
}) {
  const params = await searchParams;
  return <ContactForm initialProjectType={params?.type} />;
}
