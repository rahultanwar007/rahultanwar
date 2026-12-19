import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { cn } from "cn";
// import { getAboutData } from "@/lib/queries/site";
import { BRAND_LOCATION, BRAND_NAME, OWNER_NAME } from "@/lib/brand";
// import {
//   TestimonialsCarousel,
//   type TestimonialItem,
// } from "@/components/site/testimonials-carousel";
import { IconBadge } from "@/components/site/service-icon";
import { Reveal } from "@/components/site/reveal";
import { SectionHeader } from "@/components/site/section-header";
import { IllustrationCard, SplitSection } from "@/components/site/split-section";
import { CtaStrip } from "@/components/site/cta-strip";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: `About ${OWNER_NAME} | ${BRAND_NAME}`,
  description: `Meet ${OWNER_NAME}, founder of ${BRAND_NAME}, building fast, easy-to-manage websites that help businesses bring in customers.`,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/about",
    siteName: BRAND_NAME,
    title: `About ${OWNER_NAME} | ${BRAND_NAME}`,
    description: `Meet ${OWNER_NAME}, founder of ${BRAND_NAME}, building fast, easy-to-manage websites that help businesses bring in customers.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `About ${OWNER_NAME} | ${BRAND_NAME}`,
    description: `Meet ${OWNER_NAME}, founder of ${BRAND_NAME}, building fast, easy-to-manage websites that help businesses bring in customers.`,
  },
};

// TODO(owner): Add a real founder portrait (~800x800 WebP) at public/images/owner-photo.webp and update OWNER_PHOTO_SRC below.
const OWNER_PHOTO_SRC = "/images/about-founder.svg";

const WORK_PRINCIPLES = [
  {
    icon: UserCheck,
    title: "Direct chat, no middlemen",
    description:
      "You message the person designing and building your website directly on WhatsApp.",
  },
  {
    icon: Sparkles,
    title: "Built to bring enquiries",
    description:
      "Clear pages and fast phone loading turn casual visitors into real customer messages.",
  },
  {
    icon: ShieldCheck,
    title: "Simple control and full ownership",
    description:
      "You own your domain and content, with one simple place to manage everything.",
  },
] as const;

const OWNER_HIGHLIGHTS = [
  "Update headlines, photos, and business hours yourself in minutes",
  "Send rough notes on WhatsApp whenever you want a hand",
  "We keep your site updated, backed up, and protected from spam",
] as const;

/*
function truncateWords(text: string, maxWords: number): string {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return words.join(" ");
  return `${words.slice(0, maxWords).join(" ").replace(/[.,;:!?-]+$/, "")}...`;
}
*/

// TODO(owner): Replace the anonymous seed testimonial ("Founder & Creative Director") in Admin with a real client's full name, role, avatar, and permission so endorsements appear on About.
/*
function isNamedClientTestimonial(t: TestimonialItem): boolean {
  const name = t.clientName.trim();
  if (!name) return false;
  return !/^(founder|client|owner|director|partner|customer|anonymous|todo)\b/i.test(
    name
  );
}
*/

export default async function AboutPage() {
  /*
  const { testimonials } = await getAboutData();

  const verifiedTestimonials: TestimonialItem[] = testimonials
    .filter(isNamedClientTestimonial)
    .map((t) => ({
      ...t,
      content: truncateWords(t.content, 32),
    }));
  */

  return (
    <div>
      {/* 1. Founder Hero */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 md:pt-14 md:pb-16">
          <SplitSection
            visual={
              <Card className="gap-3 ring-0 rounded-3xl bento-card p-3 sm:p-4 max-w-md mx-auto lg:ml-auto lg:mr-0 animate-hero-visual">
                <IllustrationCard
                  src={OWNER_PHOTO_SRC}
                  alt={`${OWNER_NAME}, founder of ${BRAND_NAME}`}
                  width={800}
                  height={800}
                  priority
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="p-0 border-0 shadow-none"
                />
                <div className="flex items-center justify-between gap-3 px-2 pb-1 text-sm">
                  <div>
                    <div className="font-display font-bold text-foreground">
                      {OWNER_NAME}
                    </div>
                    <div className="text-muted-foreground">
                      Founder, {BRAND_NAME}
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-muted-foreground shrink-0">
                    <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>{BRAND_LOCATION}</span>
                  </div>
                </div>
              </Card>
            }
          >
            <div
              className="animate-hero-up"
              style={{ "--stagger-delay": "0ms" } as CSSProperties}
            >
              <Badge
                variant="outline"
                className="h-auto px-3 py-1 rounded-full bg-primary/10 border-primary/25 text-primary text-sm font-medium"
              >
                Founder-Led Studio
              </Badge>
            </div>

            <h1
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-foreground animate-hero-up"
              style={{ "--stagger-delay": "80ms" } as CSSProperties}
            >
              Meet {OWNER_NAME}, founder of {BRAND_NAME}
            </h1>

            <p
              className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl animate-hero-up"
              style={{ "--stagger-delay": "150ms" } as CSSProperties}
            >
              I build fast, clear websites for business owners who want more
              customer enquiries without technical headaches.
            </p>

            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 animate-hero-up"
              style={{ "--stagger-delay": "220ms" } as CSSProperties}
            >
              <div className="flex items-center gap-2.5 rounded-2xl bento-card bento-card-interactive p-3">
                <IconBadge icon={MapPin} size="sm" />
                <span className="text-sm font-medium text-foreground leading-snug">
                  Based in {BRAND_LOCATION}
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl bento-card bento-card-interactive p-3">
                <IconBadge icon={MessageCircle} size="sm" />
                <span className="text-sm font-medium text-foreground leading-snug">
                  Direct WhatsApp access from day one
                </span>
              </div>
            </div>

            <div
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 animate-hero-up"
              style={{ "--stagger-delay": "290ms" } as CSSProperties}
            >
              <WhatsAppButton
                size="lg"
                message="Hi Rahul, I'd like to discuss a website for my business."
                className="h-auto py-3 px-6 rounded-xl shadow-lg shadow-primary/15"
              />
              <Link
                href="/projects"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "group h-auto py-3 px-5 rounded-xl bento-card bento-card-interactive text-foreground text-sm font-semibold gap-1.5"
                )}
              >
                <span>See our work</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </SplitSection>
        </div>
      </section>

      {/* 2. Three Plain-Language Work Principles */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <SectionHeader
            eyebrow="How We Work With You"
            title="Three promises behind every website"
            intro="You get personal attention, plain-English updates, and a website you truly own."
            className="mb-8"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {WORK_PRINCIPLES.map(({ icon, title, description }, idx) => (
              <Reveal
                key={title}
                variant="up"
                delay={idx * 90}
                className="h-full"
              >
                <Card className="group h-full gap-0 ring-0 p-5 sm:p-6 rounded-2xl bento-card bento-card-interactive space-y-3">
                  <IconBadge icon={icon} size="lg" />
                  <h3 className="font-display text-lg font-bold text-foreground leading-snug">
                    {title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Built for Busy Business Owners (Alternating Split Section) */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <Reveal variant="up">
            <SplitSection
              reverse
              visual={
                <IllustrationCard
                  src="/images/service-easy-edit-admin.svg"
                  alt="Simple visual editing panel for changing page text and photos"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              }
            >
              <IconBadge icon={SlidersHorizontal} size="lg" />

              <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground leading-snug">
                Made for busy business owners, not tech teams
              </h2>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Your website should save you time, not create another chore. We
                handle the setup and hand you simple controls anyone on your team
                can use.
              </p>

              <ul className="space-y-2 pt-1">
                {OWNER_HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-foreground/85"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <span>Explore our services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </SplitSection>
          </Reveal>
        </div>
      </section>

      {/* 4. Honest Named-Only Client Endorsements (commented out until real client endorsements are added) */}
      {/*
      {verifiedTestimonials.length > 0 && (
        <section className="border-b border-border">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
            <div className="max-w-3xl mx-auto">
              <Reveal variant="fade">
                <TestimonialsCarousel testimonials={verifiedTestimonials} />
              </Reveal>
            </div>
          </div>
        </section>
      )}
      */}

      {/* 5. Closing WhatsApp CTA Strip */}
      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <CtaStrip
            eyebrow="Talk Direct With Rahul"
            title="Want a website that brings you more customers?"
            description="Send a quick WhatsApp message and tell me about your business."
            whatsappMessage="Hi Rahul, I'd like to discuss a website for my business."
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
