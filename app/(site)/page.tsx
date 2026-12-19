import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Laptop,
  MessageCircle,
  Rocket,
  Search,
  Smartphone,
  Zap,
} from "lucide-react";
import { cn } from "cn";
import { getHomepageData } from "@/lib/queries/site";
import { BRAND_NAME, BRAND_TAGLINE } from "@/lib/brand";
import { PUBLIC_SERVICES } from "@/lib/content/services";
import {
  formatPublicPost,
  isUnoptimizedBlogImageSrc,
} from "@/lib/content/blog";
import { optimizeScreenshotUrl } from "@/lib/screenshot";
import { BrowserFrame, PhoneFrame } from "@/components/site/device-frames";
import { HeroIllustration } from "@/components/site/hero-illustration";
import { Reveal } from "@/components/site/reveal";
import { IconBadge } from "@/components/site/service-icon";
import { SectionHeader } from "@/components/site/section-header";
import {
  IllustrationCard,
  SplitSection,
  ThemedCoverImage,
} from "@/components/site/split-section";
import { CtaStrip } from "@/components/site/cta-strip";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
// import {
//   TestimonialsCarousel,
//   type TestimonialItem,
// } from "@/components/site/testimonials-carousel";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: `${BRAND_NAME} — ${BRAND_TAGLINE}`,
  description:
    "Business websites that open instantly, look great on any screen, and help customers find you on Google.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: BRAND_NAME,
    title: `${BRAND_NAME} — ${BRAND_TAGLINE}`,
    description:
      "Business websites that open instantly, look great on any screen, and help customers find you on Google.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} — ${BRAND_TAGLINE}`,
    description:
      "Business websites that open instantly, look great on any screen, and help customers find you on Google.",
  },
};

const HERO_BENEFITS = [
  { icon: Zap, label: "Pages open instantly" },
  { icon: Smartphone, label: "Looks great on any screen" },
  { icon: Search, label: "Customers find you on Google" },
] as const;

const PROCESS_STEPS = [
  {
    step: "Step 01",
    icon: MessageCircle,
    title: "Chat on WhatsApp",
    description:
      "Tell us what your business does and what you want customers to do.",
  },
  {
    step: "Step 02",
    icon: Laptop,
    title: "See a live preview",
    description:
      "Open your new website on your phone and share feedback in plain English.",
  },
  {
    step: "Step 03",
    icon: Rocket,
    title: "Launch and get enquiries",
    description:
      "We connect your domain, set up Google visibility and hand you easy controls.",
  },
] as const;

function cleanDomain(url?: string | null): string {
  if (!url) return "live-preview";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/^www\./, "");
  }
}

function resolveScreenshotSrc({
  coverUrl,
  mobileCoverUrl,
  liveUrl,
  viewport,
  cacheVersion,
}: {
  coverUrl?: string | null;
  mobileCoverUrl?: string | null;
  liveUrl?: string | null;
  viewport: "desktop" | "mobile";
  cacheVersion?: string | number | null;
}): string | null {
  const versionParam = cacheVersion ? `&v=${cacheVersion}` : "";

  if (viewport === "desktop") {
    if (coverUrl) return optimizeScreenshotUrl(coverUrl, "desktop");
    if (liveUrl) {
      return `/api/screenshot?url=${encodeURIComponent(liveUrl)}&viewport=desktop${versionParam}`;
    }
    if (mobileCoverUrl) return optimizeScreenshotUrl(mobileCoverUrl, "desktop");
    return null;
  }

  if (mobileCoverUrl) return optimizeScreenshotUrl(mobileCoverUrl, "mobile");
  if (!coverUrl && liveUrl) {
    return `/api/screenshot?url=${encodeURIComponent(liveUrl)}&viewport=mobile${versionParam}`;
  }
  if (coverUrl) return optimizeScreenshotUrl(coverUrl, "mobile");
  return null;
}

function truncateWords(text: string, maxWords: number): string {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return words.join(" ");
  return `${words.slice(0, maxWords).join(" ").replace(/[.,;:!?-]+$/, "")}...`;
}

function formatDate(d: Date | string | null): string {
  if (!d) return "Recently";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(d));
}

function formatHomeProject(project: {
  slug: string;
  title: string;
  category: string;
  summary: string;
}): {
  title: string;
  categoryLabel: string;
  description: string;
  highlights: readonly string[];
} {
  if (project.slug === "the-vow-atelier-ecommerce-cms") {
    return {
      title: "The Vow Atelier",
      categoryLabel: "Online Store & Custom Orders",
      description:
        "Custom bouquet builder with instant WhatsApp orders and one simple place to manage enquiries.",
      highlights: [
        "Guided 4-step bouquet picker for shoppers",
        "Pre-filled WhatsApp orders sent straight to the studio",
        "One simple place to update products and track enquiries",
      ],
    };
  }

  const cleanTitle = project.title.split(" — ")[0]?.trim() || project.title;
  const normalizedCategory = project.category.toLowerCase();
  const categoryLabel =
    normalizedCategory.includes("full") || normalizedCategory.includes("web")
      ? "Business Website"
      : normalizedCategory.includes("comm") ||
          normalizedCategory.includes("store")
        ? "Online Store"
        : project.category;

  return {
    title: cleanTitle,
    categoryLabel,
    description: truncateWords(project.summary, 14),
    highlights: [],
  };
}

// TODO(owner): Replace the anonymous seed testimonial ("Founder & Creative Director") in Admin with a real client's full name, role, avatar, and permission before displaying endorsements on Home.
/*
function isNamedClientTestimonial(t: TestimonialItem): boolean {
  const name = t.clientName.trim();
  if (!name) return false;
  return !/^(founder|client|owner|director|partner|customer|anonymous|todo)\b/i.test(
    name
  );
}
*/

export default async function HomePage() {
  const data = await getHomepageData();
  const { settings, projects, recentPosts } = data;

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 2);
  const displayProjects =
    featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 2);

  /*
  const verifiedTestimonials: TestimonialItem[] = data.testimonials
    .filter(isNamedClientTestimonial)
    .map((t) => ({
      ...t,
      content: truncateWords(t.content, 32),
    }));
  */

  const displayPosts = recentPosts.slice(0, 3);
  const [leadService, ...otherServices] = PUBLIC_SERVICES;

  return (
    <div>
      {/* 1. Hero Section — Editorial Studio Stage */}
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-blueprint-grid"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-terracotta/10 blur-3xl"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6 sm:pt-8 sm:pb-10 md:pt-12 md:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-center">
            {/* Left: Editorial Pitch (5 cols on desktop) */}
            <div className="lg:col-span-5 space-y-3.5 sm:space-y-4">
              {settings?.availableForWork !== false && (
                <div
                  className="inline-flex flex-wrap items-center gap-2 font-mono text-sm animate-hero-up"
                  style={{ "--stagger-delay": "0ms" } as CSSProperties}
                >
                  <span
                    className="w-2 h-2 rounded-full bg-terracotta animate-pulse shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-terracotta font-medium">
                    Taking on new projects
                  </span>
                  <span
                    className="hidden sm:inline text-border"
                    aria-hidden="true"
                  >
                    /
                  </span>
                  <span className="hidden sm:inline text-muted-foreground">
                    Direct founder chat
                  </span>
                </div>
              )}

              <h1
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-foreground text-balance animate-hero-up"
                style={{ "--stagger-delay": "70ms" } as CSSProperties}
              >
                {BRAND_TAGLINE === "Websites that bring you customers" ? (
                  <>
                    Websites that{" "}
                    <span className="relative inline-block text-terracotta">
                      bring you customers
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 240 12"
                        fill="none"
                        className="pointer-events-none absolute -bottom-1.5 left-0 w-full h-2.5 text-terracotta/65"
                      >
                        <path
                          d="M3 9C58 2.5 154 1.5 237 7.5"
                          stroke="currentColor"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </>
                ) : (
                  BRAND_TAGLINE
                )}
              </h1>

              <p
                className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed text-pretty max-w-md animate-hero-up"
                style={{ "--stagger-delay": "140ms" } as CSSProperties}
              >
                Fast, custom websites built to rank on Google and send enquiries
                straight to your WhatsApp.
              </p>

              <div
                className="flex flex-row flex-wrap items-center gap-2.5 pt-0.5 animate-hero-up"
                style={{ "--stagger-delay": "200ms" } as CSSProperties}
              >
                <WhatsAppButton
                  size="lg"
                  message="Hi, I'd like to discuss a website for my business."
                  className="h-auto py-2.5 sm:py-3 px-4 sm:px-5 rounded-xl shadow-lg shadow-primary/15"
                />
                <Link
                  href="/projects"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "group h-auto py-2.5 sm:py-3 px-4 rounded-xl bento-card bento-card-interactive text-foreground text-sm font-semibold gap-1.5"
                  )}
                >
                  <span>See our work</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              {/* Desktop-only compact studio guarantee pills */}
              <div
                className="hidden lg:flex flex-wrap items-center gap-2 pt-2 animate-hero-up"
                style={{ "--stagger-delay": "260ms" } as CSSProperties}
              >
                {HERO_BENEFITS.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bento-card text-sm text-foreground/90"
                  >
                    <Icon
                      className="h-3.5 w-3.5 text-terracotta shrink-0"
                      aria-hidden="true"
                    />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Framed Studio Artboard Stage (7 cols on desktop, immediately above fold on mobile) */}
            <div className="lg:col-span-7 w-full">
              <HeroIllustration />

              {/* Mobile-only compact horizontal guarantee strip below visual */}
              <div
                className="flex lg:hidden flex-wrap items-center justify-center gap-2 pt-3 animate-hero-up"
                style={{ "--stagger-delay": "240ms" } as CSSProperties}
              >
                {HERO_BENEFITS.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bento-card text-sm text-foreground/90"
                  >
                    <Icon
                      className="h-3.5 w-3.5 text-terracotta shrink-0"
                      aria-hidden="true"
                    />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Work Showcase */}
      {displayProjects.length > 0 && (
        <section className="border-b border-border">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
            <SectionHeader
              eyebrow="Our Work"
              title="Real websites built for growing businesses"
              intro="See how a clear layout and smooth ordering turn visitors into paying customers."
              action={
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-secondary hover:bg-muted text-sm font-semibold text-foreground transition"
                >
                  <span>See our work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
              className="mb-8"
            />

            <div className="space-y-6">
              {displayProjects.map((project, index) => {
                const item = formatHomeProject(project);
                const cacheVersion = project.screenshotCapturedAt
                  ? new Date(project.screenshotCapturedAt).getTime()
                  : null;
                const desktopSrc = resolveScreenshotSrc({
                  coverUrl: project.coverMedia?.url,
                  mobileCoverUrl: project.mobileCoverMedia?.url,
                  liveUrl: project.liveUrl,
                  viewport: "desktop",
                  cacheVersion,
                });
                const mobileSrc = resolveScreenshotSrc({
                  coverUrl: project.coverMedia?.url,
                  mobileCoverUrl: project.mobileCoverMedia?.url,
                  liveUrl: project.liveUrl,
                  viewport: "mobile",
                  cacheVersion,
                });

                return (
                  <Reveal key={project.id} variant="up" delay={index * 100}>
                    <Card className="group gap-0 ring-0 rounded-3xl bento-card p-5 sm:p-7">
                      <SplitSection
                        reverse={index % 2 === 0}
                        visual={
                          <div className="relative pb-6 sm:pb-10 sm:pr-10">
                            <BrowserFrame
                              src={desktopSrc}
                              alt={`${item.title} desktop website preview`}
                              liveUrl={project.liveUrl}
                              cacheVersion={cacheVersion}
                              fallbackTitle={item.title}
                              fallbackSubtitle="Live client website"
                              sizes="(max-width: 1024px) 100vw, 50vw"
                              className="shadow-lg transition-transform duration-300 group-hover:-translate-y-0.5"
                            />
                            <div className="hidden sm:block absolute -bottom-2 right-0 w-36 md:w-40 transition-transform duration-300 group-hover:-translate-y-1.5">
                              <PhoneFrame
                                src={mobileSrc}
                                alt={`${item.title} mobile website preview`}
                                liveUrl={project.liveUrl}
                                cacheVersion={cacheVersion}
                                fallbackTitle={item.title}
                                sizes="160px"
                                className="max-w-none shadow-2xl"
                              />
                            </div>
                          </div>
                        }
                      >
                      <div>
                        <Badge
                          variant="secondary"
                          className="h-auto px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
                        >
                          {item.categoryLabel}
                        </Badge>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground leading-snug">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="hover:text-primary transition"
                        >
                          {item.title}
                        </Link>
                      </h3>

                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>

                      {item.highlights.length > 0 && (
                        <ul className="space-y-2 pt-1">
                          {item.highlights.map((highlight) => (
                            <li
                              key={highlight}
                              className="flex items-start gap-2.5 text-sm text-foreground/85"
                            >
                              <CheckCircle2
                                className="h-4 w-4 text-primary shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <WhatsAppButton
                          message={`Hi, I'd like a website similar to ${item.title}.`}
                          className="h-auto py-2.5 px-4 rounded-xl"
                        />
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-terracotta hover:underline transition-colors px-2 py-2"
                        >
                          <span>Read case study</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-secondary hover:bg-muted text-sm font-medium text-foreground transition"
                          >
                            <span>{cleanDomain(project.liveUrl)}</span>
                            <ArrowUpRight
                              className="h-4 w-4 text-primary"
                              aria-hidden="true"
                            />
                          </a>
                        )}
                      </div>
                    </SplitSection>
                  </Card>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 3. Seven Services Overview */}
      <section className="border-b border-border bg-secondary/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <SectionHeader
            eyebrow="Services"
            title="Seven ways we help your business grow"
            intro="Start with a fast business website and add helpful tools whenever you need them."
            action={
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-terracotta hover:underline transition-colors"
              >
                <span>Explore all services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            }
            className="mb-8"
          />

          {/* Service 01: Business Websites (Featured Split Card) */}
          <Reveal variant="up">
            <Card className="gap-0 ring-0 rounded-3xl bento-card p-5 sm:p-7 mb-5">
              <SplitSection
                visual={
                  <IllustrationCard
                    src={leadService.illustration}
                    alt={leadService.illustrationAlt}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                }
              >
                <div className="flex items-center gap-3">
                  <IconBadge iconName={leadService.icon} size="lg" />
                  <span className="font-mono text-sm uppercase tracking-widest text-primary">
                    01
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground leading-snug">
                  {leadService.title}
                </h3>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {leadService.description}
                </p>

                <ul className="space-y-2 pt-1">
                  {leadService.benefits.map((benefit) => (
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

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <WhatsAppButton
                    message={leadService.whatsappMessage}
                    className="h-auto py-2.5 px-4 rounded-xl"
                  />
                  <Link
                    href={`/services#${leadService.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-terracotta hover:underline transition-colors px-2 py-2"
                  >
                    <span>See service details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </SplitSection>
            </Card>
          </Reveal>

          {/* Services 02-07: Balanced 3x2 Visual Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {otherServices.map((service, idx) => {
              const serviceNumber = String(idx + 2).padStart(2, "0");

              return (
                <Reveal
                  key={service.slug}
                  variant="up"
                  delay={(idx % 3) * 80}
                  className="h-full"
                >
                  <Card className="group h-full gap-0 ring-0 p-4 sm:p-5 rounded-2xl bento-card bento-card-interactive flex flex-col justify-between">
                    <div>
                      <IllustrationCard
                        src={service.illustration}
                        alt={service.illustrationAlt}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                        className="mb-4 p-1.5"
                      />

                      <div className="flex items-center justify-between gap-2">
                        <IconBadge iconName={service.icon} size="md" />
                        <span className="font-mono text-sm text-muted-foreground">
                          {serviceNumber}
                        </span>
                      </div>

                      <h3 className="font-display text-base sm:text-lg font-bold text-foreground mt-3 mb-1.5 leading-snug">
                        {service.title}
                      </h3>

                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        {service.description}
                      </p>
                    </div>

                    <WhatsAppButton
                      variant="secondary"
                      size="sm"
                      message={service.whatsappMessage}
                      className="w-full justify-center h-auto py-2.5 rounded-xl"
                    />
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. How We Work */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <SectionHeader
            eyebrow="How We Work"
            title="From first message to launch without headaches"
            intro="You focus on your customers while we handle design, setup and launch."
            className="mb-8"
          />

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute top-12 left-[16%] right-[16%] border-t-2 border-dashed border-terracotta/30"
            />
            {PROCESS_STEPS.map(({ step, icon, title, description }, idx) => (
              <Reveal key={step} variant="up" delay={idx * 100} className="h-full">
                <Card className="group relative z-10 h-full gap-0 ring-0 p-5 sm:p-6 rounded-2xl bento-card bento-card-interactive flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <IconBadge icon={icon} size="lg" />
                      <div className="flex flex-col items-end">
                        <span className="font-mono text-sm uppercase tracking-wider text-terracotta">
                          {step}
                        </span>
                        <span
                          aria-hidden="true"
                          className="font-display text-3xl font-extrabold leading-none text-terracotta/15 group-hover:text-terracotta/30 transition-colors select-none mt-1"
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                    <h3 className="font-display text-lg font-bold text-foreground mb-1.5 leading-snug">
                      {title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                      {description}
                    </p>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Honest Client Endorsements (commented out until real client endorsements are added) */}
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

      {/* 6. Latest Helpful Guides */}
      {displayPosts.length > 0 && (
        <section className="border-b border-border bg-secondary/35">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
            <SectionHeader
              eyebrow="Helpful Guides"
              title="Simple tips to get more from your website"
              intro="Plain-English reads on helping customers find, trust and message your business."
              action={
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-terracotta hover:underline transition-colors"
                >
                  <span>Read all guides</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
              className="mb-8"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
              {displayPosts.map((post, idx) => {
                const formatted = formatPublicPost(post);

                return (
                  <Reveal
                    key={post.id}
                    variant="up"
                    delay={idx * 90}
                    className="h-full"
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      className="group block h-full"
                    >
                      <Card className="h-full gap-0 ring-0 w-full p-4 sm:p-5 rounded-2xl bento-card bento-card-interactive text-left flex flex-col justify-between">
                        <div>
                          <div className="rounded-xl overflow-hidden border border-border bg-secondary/30 aspect-[16/10] mb-4">
                            <ThemedCoverImage
                              src={formatted.imageSrc}
                              alt={formatted.imageAlt}
                              width={formatted.hasCoverPhoto ? 1200 : 800}
                              height={formatted.hasCoverPhoto ? 630 : 600}
                              sizes="(max-width: 768px) 100vw, 360px"
                              loading="lazy"
                              unoptimized={isUnoptimizedBlogImageSrc(
                                formatted.imageSrc
                              )}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          </div>

                          <div className="flex items-center justify-between gap-2 font-mono text-sm text-muted-foreground mb-2">
                            <span>{formatDate(post.publishedAt)}</span>
                            <span>{post.readingTime || "Quick read"}</span>
                          </div>

                          <h3 className="font-display text-base font-bold text-foreground group-hover:text-primary transition-colors leading-snug mb-1.5">
                            {formatted.title}
                          </h3>

                          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                            {formatted.cardExcerpt}
                          </p>
                        </div>

                        <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-terracotta transition-colors">
                          <span>Read guide</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </div>
                      </Card>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 7. Closing WhatsApp CTA Banner */}
      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <CtaStrip
            eyebrow="Ready When You Are"
            title="Want a website that brings you more customers?"
            description="Send a quick message on WhatsApp and tell us about your business."
            whatsappMessage="Hi, I'd like to discuss a website for my business."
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
