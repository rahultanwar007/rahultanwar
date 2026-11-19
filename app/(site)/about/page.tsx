import Link from "next/link";
import { getAboutData } from "@/lib/queries/site";
import { buttonVariants } from "@/components/ui/button";
import { CheckCircle2, ChevronRight, Star } from "lucide-react";

export const metadata = {
  title: "About Rahul Tanwar | Full-Stack Software Engineer",
  description:
    "Learn about Rahul Tanwar's background, production experience, engineering philosophy, and the tools he uses to build modern web products.",
};

export default async function AboutPage() {
  const { experiences, skills, testimonials } = await getAboutData();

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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16">
      {/* Intro */}
      <section className="space-y-6">
        <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
          Background
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Hi, I&apos;m Rahul Tanwar.
        </h1>
        <div className="space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed">
          <p>
            I am a full-stack software engineer based in India with production experience building web applications, backend APIs, and startup MVPs.
          </p>
          <p>
            My core focus is at the intersection of developer experience and performance: architecting applications with modern Next.js App Router, TypeScript for end-to-end type safety, PostgreSQL with Prisma for relational data integrity, and Redis for low-latency caching and real-time counters.
          </p>
          <p>
            Whether collaborating as an individual contributor in an engineering sprint or leading technical delivery from scratch for founders, I prioritize clean architectural boundaries, automated testing, and proactive communication.
          </p>
        </div>
      </section>

      {/* Engineering Philosophy */}
      <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">
          How I Approach Software Engineering
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="space-y-1.5">
            <h3 className="font-semibold text-slate-900 text-sm flex items-center">
              <CheckCircle2 className="mr-2 h-4 w-4 text-blue-600" />
              Production Readiness First
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every system includes Dockerization, environment validation, database migrations, and health checks from day one.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-semibold text-slate-900 text-sm flex items-center">
              <CheckCircle2 className="mr-2 h-4 w-4 text-blue-600" />
              SEO & Core Web Vitals
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Leveraging React Server Components, Partial Prerendering, and static generation ensures fast page loads and search discoverability.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-semibold text-slate-900 text-sm flex items-center">
              <CheckCircle2 className="mr-2 h-4 w-4 text-blue-600" />
              Defensive Caching
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Tiered caching with Redis handles high traffic seamlessly, backed by graceful in-memory degradation when networks glitch.
            </p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-semibold text-slate-900 text-sm flex items-center">
              <CheckCircle2 className="mr-2 h-4 w-4 text-blue-600" />
              Rigorous Type Safety
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              From database schemas to API handlers and UI forms, types are continuous and verified with automated test suites.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="space-y-8">
        <div>
          <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
            History
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
            Work Experience
          </h2>
        </div>

        <div className="space-y-6">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {exp.role}
                  </h3>
                  <div className="text-sm font-semibold text-blue-600">
                    {exp.company}
                  </div>
                </div>
                <div className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full w-fit">
                  {exp.period}
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {exp.description}
              </p>

              {exp.achievements.length > 0 && (
                <ul className="space-y-1.5 pt-2">
                  {exp.achievements.map((a, i) => (
                    <li
                      key={i}
                      className="text-xs sm:text-sm text-slate-600 flex items-start"
                    >
                      <CheckCircle2 className="mr-2 h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Technical Skills */}
      <section className="space-y-8">
        <div>
          <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
            Stack
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
            Skills & Tools
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {Object.entries(skillsByCategory).map(([category, catSkills]) => (
            <div
              key={category}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3"
            >
              <h3 className="font-bold text-slate-900 uppercase text-xs tracking-wider pb-2 border-b border-slate-100">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {catSkills.map((s) => (
                  <span
                    key={s.id}
                    className="text-xs bg-slate-50 text-slate-700 border border-slate-200 px-2.5 py-1 rounded-md font-medium"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="space-y-8">
          <div>
            <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
              Feedback
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
              Endorsements
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4"
              >
                <div className="flex items-center space-x-1 text-amber-400">
                  {[...Array(t.rating || 5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm sm:text-base text-slate-600 italic leading-relaxed">
                  &ldquo;{t.content}&rdquo;
                </p>
                <div>
                  <div className="font-bold text-slate-900 text-sm">
                    {t.clientName}
                  </div>
                  <div className="text-xs text-slate-500">
                    {t.clientRole}
                    {t.company ? ` • ${t.company}` : ""}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Footer CTA */}
      <footer className="text-center pt-8 border-t border-slate-200 space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">
          Want to work together?
        </h2>
        <p className="text-sm text-slate-600">
          I am currently available for freelance projects, contract roles, and startup MVP builds.
        </p>
        <Link
          href="/contact"
          className={buttonVariants({
            className: "bg-blue-600 hover:bg-blue-700 text-white flex items-center mx-auto w-fit",
          })}
        >
          <span>Get in Touch</span>
          <ChevronRight className="ml-1 h-4 w-4" />
        </Link>
      </footer>
    </div>
  );
}
