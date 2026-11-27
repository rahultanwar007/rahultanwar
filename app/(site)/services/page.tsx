import Link from "next/link";
import { getServicesData } from "@/lib/queries/site";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import {
  Bot,
  TrendingUp,
  Rocket,
  ShieldCheck,
  CheckCircle2,
  Zap,
  Info,
} from "lucide-react";

export const metadata = {
  title: "Web Development Packages & Pricing | Rahul Tanwar",
  description:
    "Affordable website packages for Indian businesses — Starter Launch (₹7,999), SEO Growth Pro (₹14,999), AI & Scale Engine (₹24,999), and Care & Security Plan (₹1,499/mo).",
};

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Bot,
  TrendingUp,
  Rocket,
  ShieldCheck,
};

const BADGE_STYLES: Record<string, string> = {
  "Most Advanced":
    "bg-primary/15 text-primary border border-primary/30",
  "Most Popular":
    "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30",
  "Best Value":
    "bg-sky-500/15 text-sky-600 dark:text-sky-400 border border-sky-500/30",
  "Add-On":
    "bg-muted text-muted-foreground border border-border",
};

const CARD_HIGHLIGHT: Record<string, string> = {
  "Most Advanced": "ring-1 ring-primary/40",
  "Most Popular": "ring-1 ring-emerald-500/40",
  "Best Value": "",
  "Add-On": "opacity-90",
};

export default async function ServicesPage() {
  const services = await getServicesData();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-6 md:py-12 space-y-10">
      {/* Page Header */}
      <div>
        <div className="font-mono text-[10.5px] uppercase tracking-widest text-primary mb-1">
          Packages & Pricing
        </div>
        <h1 className="font-display text-xl md:text-3xl font-extrabold text-foreground mb-1.5">
          Website Packages for Indian Businesses
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
          Fixed-price, no-surprise web development. Pick the package that fits
          your stage — upgrade any time.
        </p>
      </div>

      {/* BYOK callout */}
      <div className="flex items-start gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4 text-xs text-foreground/80">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <span>
          <strong className="text-foreground">AI Assistant (BYOK):</strong> No
          expensive monthly AI subscriptions from me — just connect your own
          free/pay-as-you-go Google AI or OpenAI key inside the CMS and generate
          SEO tags, outlines &amp; FAQs for less than{" "}
          <strong className="text-foreground">₹1 per blog post</strong>.
        </span>
      </div>

      {/* Packages Grid */}
      {services.length > 0 && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {services.map((s) => {
            const IconComponent = ICON_MAP[s.icon] ?? Zap;
            const badgeStyle = BADGE_STYLES[s.badge ?? ""] ?? "";
            const cardHighlight = CARD_HIGHLIGHT[s.badge ?? ""] ?? "";
            const isMonthly = s.slug === "care-security-plan";

            return (
              <Card
                key={s.id}
                className={cn(
                  "gap-0 ring-0 p-5 sm:p-6 rounded-2xl bento-card flex flex-col justify-between",
                  cardHighlight
                )}
              >
                <div>
                  {/* Badge + Icon row */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <IconComponent className="h-4 w-4" />
                      </span>
                    </div>
                    {s.badge && (
                      <Badge
                        variant="secondary"
                        className={cn(
                          "h-auto px-2.5 py-0.5 rounded-full font-mono text-[10.5px] font-semibold",
                          badgeStyle
                        )}
                      >
                        {s.badge}
                      </Badge>
                    )}
                  </div>

                  {/* Title */}
                  <h2 className="font-display text-base sm:text-lg font-bold text-foreground mb-1">
                    {s.title}
                  </h2>

                  {/* Price */}
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className="font-mono text-2xl font-extrabold text-primary">
                      {s.price}
                    </span>
                    {isMonthly && (
                      <span className="font-mono text-xs text-muted-foreground">
                        add-on
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    {s.description}
                  </p>

                  {/* Features */}
                  {s.features && s.features.length > 0 && (
                    <ul className="space-y-1.5 mb-6">
                      {s.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2 text-xs text-foreground/80"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <Link
                  href={`/contact?type=${encodeURIComponent(s.title)}`}
                  className={cn(
                    buttonVariants({ size: "default" }),
                    "w-full h-10 py-2.5 rounded-xl text-xs font-semibold text-center transition",
                    s.badge === "Most Popular" || s.badge === "Most Advanced"
                      ? "bg-primary text-primary-foreground hover:opacity-90"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  Get Started →
                </Link>
              </Card>
            );
          })}
        </section>
      )}

      {/* Domain / Hosting Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-border bg-secondary/40 p-4 text-xs text-muted-foreground">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
        <span>
          <strong className="text-foreground">Domain &amp; Hosting (Excluded):</strong>{" "}
          Domain and hosting are billed at actuals (~₹3,000–₹4,000/year) directly
          on the client&apos;s card so you retain 100% ownership.
        </span>
      </div>

      {/* CTA strip */}
      <section className="rounded-2xl border border-primary/20 bg-primary/5 p-6 sm:p-8 text-center space-y-3">
        <h2 className="font-display text-base md:text-xl font-bold text-foreground">
          Not sure which package fits?
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
          Drop me a quick message and I&apos;ll recommend the right package for
          your business goals — no sales pressure, just honest advice.
        </p>
        <Link
          href="/contact"
          className={cn(
            buttonVariants({ size: "default" }),
            "h-10 px-6 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition"
          )}
        >
          Let&apos;s Talk →
        </Link>
      </section>
    </div>
  );
}
