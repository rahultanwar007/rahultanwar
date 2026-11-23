import Link from "next/link";
import { getAboutData } from "@/lib/queries/site";
import { TestimonialsCarousel } from "@/components/site/testimonials-carousel";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

export const metadata = {
  title: "About | Rahul Tanwar",
  description:
    "Learn about Rahul Tanwar's engineering philosophy, experience, technical stack, and client endorsements.",
};

export default async function AboutPage() {
  const { experiences, skills, testimonials } = await getAboutData();

  const pillars = [
    {
      num: "01",
      title: "Type-Safe End-to-End",
      desc: "Strict TypeScript contracts from PostgreSQL schemas to React Server Components eliminate whole classes of runtime bugs.",
    },
    {
      num: "02",
      title: "Performance First",
      desc: "Speed builds user trust. Every route is engineered with intelligent caching, streaming boundaries, and indexed queries.",
    },
    {
      num: "03",
      title: "Resilient Systems",
      desc: "Clean validation, role-based access control, rate limiting, and graceful fallbacks keep production apps reliable.",
    },
  ];

  const skillsByCategory = skills.reduce(
    (acc, skill) => {
      const cat = skill.category;
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(skill);
      return acc;
    },
    {} as Record<string, typeof skills>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-6 md:py-12 space-y-8">
      {/* Intro */}
      <section className="space-y-4">
        <h1 className="font-display text-xl md:text-3xl font-extrabold text-zinc-900 dark:text-white">
          About Rahul Tanwar
        </h1>
        <p className="text-xs sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
          I&apos;m Rahul Tanwar—a full-stack software engineer focused on systems
          reliability and refined product design. I help startups, founders, and
          clients ship resilient web platforms and custom CMS tools without
          unnecessary bloat.
        </p>

        {/* Engineering Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 md:gap-5 pt-2">
          {pillars.map((p) => (
            <Card key={p.num} className="gap-0 ring-0 p-4 sm:p-5 rounded-2xl bento-card">
              <div className="font-mono text-[10.5px] text-indigo-500 dark:text-indigo-400 mb-1">
                PILLAR {p.num}
              </div>
              <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white mb-1.5">
                {p.title}
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {p.desc}
              </p>
            </Card>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="/api/resume"
            className={cn(
              buttonVariants({ size: "default" }),
              "h-10 py-2.5 px-5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs font-semibold hover:opacity-90 transition"
            )}
          >
            Download CV ↓
          </a>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "default" }),
              "h-10 py-2.5 px-5 rounded-xl bento-card bento-card-interactive text-xs font-medium text-zinc-900 dark:text-zinc-100"
            )}
          >
            Contact Me →
          </Link>
        </div>
      </section>

      {/* Career Experience & Testimonials Split */}
      {(experiences.length > 0 || testimonials.length > 0) && (
        <section className="pt-6 border-t border-zinc-200/70 dark:border-white/[0.07] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {experiences.length > 0 && (
            <div className="lg:col-span-7 space-y-4">
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-widest text-zinc-400">
                  Background
                </div>
                <h2 className="font-display text-base md:text-xl font-bold text-zinc-900 dark:text-white">
                  Experience &amp; Education
                </h2>
              </div>

              <div className="relative pl-5 border-l border-zinc-200 dark:border-white/15 space-y-6">
                {experiences.map((exp, i) => (
                  <div key={exp.id} className="relative">
                    <span
                      className={`absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full ${
                        i === 0
                          ? "bg-emerald-400 ring-4 ring-emerald-500/20"
                          : "bg-zinc-400 dark:bg-zinc-600"
                      }`}
                    />
                    <div className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                      {exp.period}
                    </div>
                    <div className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">
                      {exp.role}
                    </div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 mb-2">
                      {exp.company}
                      {exp.location ? ` · ${exp.location}` : ""}
                    </div>
                    {exp.achievements.length > 0 && (
                      <ul className="space-y-1.5">
                        {exp.achievements.map((a, idx) => (
                          <li
                            key={idx}
                            className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed flex gap-2"
                          >
                            <span className="text-indigo-400">▹</span>
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {testimonials.length > 0 && (
            <div className="lg:col-span-5">
              <TestimonialsCarousel testimonials={testimonials} />
            </div>
          )}
        </section>
      )}

      {/* Technical Stack Matrix */}
      {skills.length > 0 && (
        <section className="space-y-4 pt-6 border-t border-zinc-200/70 dark:border-white/[0.07]">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-widest text-zinc-400">
              Skills &amp; Tools
            </div>
            <h2 className="font-display text-base md:text-2xl font-bold text-zinc-900 dark:text-white">
              Technical Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5">
            {Object.entries(skillsByCategory).map(([category, catSkills]) => (
              <Card key={category} className="gap-0 ring-0 p-4 sm:p-5 rounded-2xl bento-card">
                <div className="text-[11px] font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3">
                  {category}
                </div>
                <div className="space-y-3">
                  {catSkills.map((sk) => {
                    const pct = sk.level ?? 90;
                    return (
                      <div key={sk.id}>
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-medium text-zinc-800 dark:text-zinc-200">
                            {sk.name}
                          </span>
                          <span className="font-mono text-[10.5px] text-zinc-400">
                            {pct}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-white/[0.07] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
