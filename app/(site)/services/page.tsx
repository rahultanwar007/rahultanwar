import Link from "next/link";
import { getServicesData, getSiteSettings } from "@/lib/queries/site";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

export const metadata = {
  title: "Engineering Services & Engagement Models | Rahul Tanwar",
  description:
    "High-leverage engineering sprints tailored to product stage: Startup MVP Sprints, Full-Stack Feature Development, and Technical Advisory.",
};

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([
    getServicesData(),
    getSiteSettings(),
  ]);

  const engagementModels = [
    {
      name: "Startup MVP Sprint",
      duration: "3–4 Weeks",
      price: settings?.projectStartingRate
        ? `From ${settings.projectStartingRate}`
        : "From ₹75,000",
      badge: "Most Popular",
      deliverables: [
        "Full-stack Next.js + Postgres architecture",
        "Auth, payment workflows & custom Admin CMS",
        "Automated CI/CD & Vercel/Docker deployment",
      ],
    },
    {
      name: "Full-Stack Feature Development",
      duration: "Monthly Retainer",
      price: settings?.retainerMonthlyRate
        ? `Retainer: ${settings.retainerMonthlyRate}`
        : "Retainer: ₹1,50,000 / mo",
      badge: "Embedded",
      deliverables: [
        "Autonomous end-to-end feature ownership",
        "Strict TypeScript & REST API implementation",
        "Clear GitHub PRs and async sprint updates",
      ],
    },
    {
      name: "Technical Advisory & Code Audit",
      duration: "1 Week Fixed",
      price: settings?.advisoryWeeklyRate
        ? `Sprint: ${settings.advisoryWeeklyRate}`
        : "Sprint: ₹40,000 / week",
      badge: "Deep Dive",
      deliverables: [
        "PostgreSQL query & API latency profiling",
        "Auth, rate-limiting & security hardening",
        "Prioritized architectural roadmap",
      ],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-6 md:py-12 space-y-8">
      <div>
        <h1 className="font-display text-xl md:text-3xl font-extrabold text-foreground mb-1.5">
          Engineering Services &amp; Engagement Models
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          High-leverage engineering sprints tailored to product stage.
        </p>
      </div>

      {/* Engagement Models */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-3.5 md:gap-6">
        {engagementModels.map((m) => (
          <Card
            key={m.name}
            className="gap-0 ring-0 p-5 rounded-2xl bento-card flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-xs text-primary font-medium">
                  {m.duration}
                </span>
                <Badge
                  variant="secondary"
                  className="h-auto px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-mono text-[10.5px] font-normal"
                >
                  {m.badge}
                </Badge>
              </div>

              <h2 className="font-display text-base font-bold text-foreground mb-1">
                {m.name}
              </h2>
              <div className="font-mono text-xs font-semibold text-primary mb-3">
                {m.price}
              </div>

              <ul className="space-y-2 mb-5">
                {m.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-2 text-xs text-foreground/80"
                  >
                    <span className="text-primary font-bold">✓</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={`/contact?type=${encodeURIComponent(m.name)}`}
              className={cn(
                buttonVariants({ size: "default" }),
                "w-full h-10 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold text-center hover:opacity-90 transition"
              )}
            >
              Select {m.name.split(" ")[0]} Sprint →
            </Link>
          </Card>
        ))}
      </section>

      {/* Core Capabilities from DB */}
      {services.length > 0 && (
        <section className="space-y-4 pt-6 border-t border-border">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-widest text-primary">
              Core Capabilities
            </div>
            <h2 className="font-display text-base md:text-2xl font-bold text-foreground mt-0.5">
              Technical Domains
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 md:gap-5">
            {services.map((s, idx) => (
              <Card
                key={s.id}
                className="gap-0 ring-0 p-4 sm:p-5 rounded-2xl bento-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Badge
                      variant="secondary"
                      className="h-auto px-2 py-0.5 rounded bg-primary/15 text-primary font-mono text-[10.5px] font-semibold"
                    >
                      0{idx + 1}
                    </Badge>
                    <span className="font-mono text-[10.5px] text-muted-foreground">
                      {s.icon && s.icon.includes("Week") ? s.icon : "2–4 Wks"}
                    </span>
                  </div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-foreground mb-1.5">
                    {s.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    {s.description}
                  </p>
                </div>
                {s.features && s.features.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {s.features.map((f, i) => (
                      <Badge
                        key={i}
                        variant="secondary"
                        className="h-auto px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground font-mono text-[10px] font-normal"
                      >
                        {f}
                      </Badge>
                    ))}
                  </div>
                )}
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
