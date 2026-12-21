import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  HelpCircle,
  Mail,
  MessageCircle,
} from "lucide-react";
import { cn } from "cn";
import { ContactForm, CopyEmailCard } from "@/components/site/contact-form";
import { FaqAccordion, type FaqItem } from "@/components/site/faq-accordion";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { IconBadge } from "@/components/site/service-icon";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { getSiteSettings } from "@/lib/queries/site";
import { getBookingUrl } from "@/lib/booking";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { env, SITE_EMAIL } from "@/lib/env";
import { BRAND_NAME, CONTACT_EMAIL } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Contact Us | ${BRAND_NAME}`,
  description: `Chat with ${BRAND_NAME} on WhatsApp or send a quick message about your business website.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/contact",
    siteName: BRAND_NAME,
    title: `Contact Us | ${BRAND_NAME}`,
    description: `Chat with ${BRAND_NAME} on WhatsApp or send a quick message about your business website.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact Us | ${BRAND_NAME}`,
    description: `Chat with ${BRAND_NAME} on WhatsApp or send a quick message about your business website.`,
  },
};

// TODO(owner): Confirm "reply within 24 hours" and "5 to 7 business days" kickoff window match your current schedule.
const CONTACT_FAQS: FaqItem[] = [
  {
    q: "What should I include in my first message?",
    a: "Just tell us what your business does and what you want customers to do on your website. Even two or three rough sentences on WhatsApp are enough to get started.",
  },
  {
    q: "How quickly do you reply and start new projects?",
    a: "We reply to WhatsApp and form messages within 24 hours on business days. Most new website projects can start within 5 to 7 business days.",
  },
  {
    q: "How do we stay in touch while my website is being built?",
    a: "We share live preview links you can open right on your phone and discuss feedback on WhatsApp. You always see clear progress without sitting through long meetings.",
  },
  {
    q: "Who owns my domain, website, and content?",
    a: "You keep full ownership of your domain name, photos, written content, and accounts from day one. Nothing is ever locked away from your business.",
  },
];

export default async function ContactPage({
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
      {/* 1. Hero Header */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 md:pt-12 md:pb-12">
          <SectionHeader
            as="h1"
            eyebrow="Get in Touch"
            title="Contact Us or Start a Conversation"
            intro="Chat with us on WhatsApp for a quick reply, or send a short note below."
            action={
              <div className="flex flex-wrap items-center gap-2.5">
                <WhatsAppButton
                  message="Hi, I'd like to discuss a website for my business."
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
              </div>
            }
          />
        </div>
      </section>

      {/* 2. Three Ways to Reach Us + Simple Inquiry Form */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14 space-y-8 md:space-y-10">
          <div className="space-y-5">
            <SectionHeader
              eyebrow="Three Ways to Connect"
              title="Choose what feels easiest for you"
              intro="Message us on WhatsApp, book a quick call, or send a short note below."
            />

            <div
              className={cn(
                "grid grid-cols-1 gap-4 md:gap-5",
                bookingUrl ? "md:grid-cols-3" : "md:grid-cols-2"
              )}
            >
              <Reveal variant="up" className="h-full">
                <Card className="h-full gap-4 ring-0 p-5 sm:p-6 rounded-3xl bento-card border-primary/25 bg-primary/5 flex flex-col justify-between">
                  <div className="space-y-3">
                    <IconBadge icon={MessageCircle} size="lg" />
                    <div className="space-y-1.5">
                      <h2 className="font-display text-lg sm:text-xl font-bold text-foreground leading-snug">
                        WhatsApp now
                      </h2>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Message us directly about your business and get clear
                        answers without waiting.
                      </p>
                    </div>
                  </div>
                  <WhatsAppButton
                    message="Hi, I'd like to discuss a website for my business."
                    className="w-full justify-center h-auto py-3 px-5 rounded-xl shadow-lg shadow-primary/15"
                  />
                </Card>
              </Reveal>

              {bookingUrl && (
                <Reveal variant="up" delay={70} className="h-full">
                  <Card className="h-full gap-4 ring-0 p-5 sm:p-6 rounded-3xl bento-card flex flex-col justify-between">
                    <div className="space-y-3">
                      <IconBadge icon={Calendar} size="lg" />
                      <div className="space-y-1.5">
                        <h2 className="font-display text-lg sm:text-xl font-bold text-foreground leading-snug">
                          Book a call
                        </h2>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Pick a quick slot on our calendar to talk through your
                          website.
                        </p>
                      </div>
                    </div>
                    <a
                      href={bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "w-full justify-center h-auto py-3 px-5 rounded-xl bento-card bento-card-interactive text-foreground text-sm font-semibold gap-1.5"
                      )}
                    >
                      <span>Book a call</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-primary"
                        aria-hidden="true"
                      />
                    </a>
                  </Card>
                </Reveal>
              )}

              <Reveal variant="up" delay={bookingUrl ? 140 : 70} className="h-full">
                <Card className="h-full gap-4 ring-0 p-5 sm:p-6 rounded-3xl bento-card flex flex-col justify-between">
                  <div className="space-y-3">
                    <IconBadge icon={Mail} size="lg" />
                    <div className="space-y-1.5">
                      <h2 className="font-display text-lg sm:text-xl font-bold text-foreground leading-snug">
                        Write a message
                      </h2>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Share a few details below and we will reply within 24
                        hours.
                      </p>
                    </div>
                  </div>
                  <a
                    href="#write-message"
                    className={cn(
                      buttonVariants({ variant: "secondary" }),
                      "w-full justify-center h-auto py-3 px-5 rounded-xl text-sm font-semibold gap-1.5"
                    )}
                  >
                    <span>Write a message</span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Card>
              </Reveal>
            </div>
          </div>

          <div
            id="write-message"
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start scroll-mt-24"
          >
            {/* Left: Direct Email + Response Time */}
            <Reveal variant="up" className="lg:col-span-5 space-y-4">
              <CopyEmailCard email={contactEmail} />

              <Card className="gap-0 ring-0 p-4 rounded-2xl bento-card">
                <div className="flex items-start gap-3">
                  <IconBadge icon={Clock} size="md" />
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold text-foreground">
                      Reply within 24 hours
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Most new websites start within 5–7 business days.
                    </p>
                  </div>
                </div>
              </Card>
            </Reveal>

            {/* Right: Simple Message Form */}
            <Reveal variant="up" delay={100} className="lg:col-span-7">
              <Card className="gap-5 ring-0 p-5 sm:p-7 rounded-3xl bento-card">
                <div className="space-y-1">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-foreground leading-snug">
                    Send a quick message
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Leave your details below and we will reply personally.
                  </p>
                </div>

                <Suspense
                  fallback={
                    <div className="h-72 rounded-xl bg-muted animate-pulse" />
                  }
                >
                  <ContactFormWrapper searchParams={searchParams} />
                </Suspense>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Plain-Language Contact FAQs */}
      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <IconBadge icon={HelpCircle} size="lg" />
              <SectionHeader
                eyebrow="Before You Reach Out"
                title="Quick answers about getting started"
                intro="Here is what to expect when you message us about a project."
              />
              <WhatsAppButton
                variant="secondary"
                message="Hi, I have a quick question before starting a website project."
                className="h-auto py-2.5 px-4 rounded-xl"
              />
            </div>

            <div className="lg:col-span-7">
              <Reveal variant="up" delay={100}>
                <FaqAccordion faqs={CONTACT_FAQS} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

async function ContactFormWrapper({
  searchParams,
}: {
  searchParams?: Promise<{ type?: string }>;
}) {
  const params = await searchParams;
  return <ContactForm initialProjectType={params?.type} />;
}
