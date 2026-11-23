import Link from "next/link";
import { getHomepageData } from "@/lib/queries/site";
import {
  ProjectDiagram,
  getProjectAccent,
} from "@/components/site/project-diagram";
import { TestimonialsCarousel } from "@/components/site/testimonials-carousel";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

export const metadata = {
  title: "Rahul Tanwar — Full-Stack Software Engineer",
  description:
    "Portfolio of Rahul Tanwar — Full-Stack Software Engineer building production Next.js, React, TypeScript, Node.js, Laravel, PostgreSQL, and Redis applications.",
};

export default async function HomePage() {
  const data = await getHomepageData();
  const {
    settings,
    services,
    skills,
    projects,
    experiences,
    testimonials,
    recentPosts,
  } = data;

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
  const displayProjects =
    featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 4);
  const displayPosts = recentPosts.slice(0, 3);

  const skillsByCategory = skills.reduce(
    (acc, skill) => {
      const cat = skill.category;
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(skill);
      return acc;
    },
    {} as Record<string, typeof skills>
  );

  function formatDate(d: Date | string | null) {
    if (!d) return "Recently";
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(d));
  }

  return (
    <div>
      {/* 1. Asymmetric Desktop Hero + Responsive Mobile Stack */}
      <section className="border-b border-zinc-200/70 dark:border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-6 md:pt-14 md:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7">
              {settings?.availableForWork !== false && (
                <div className="mb-4">
                  <Badge
                    variant="outline"
                    className="h-auto px-3 py-1 rounded-full bg-emerald-500/10 border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-[11px] sm:text-xs font-medium gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>
                      {settings?.availabilityText ||
                        "Available for Full-Stack & Backend Projects"}
                    </span>
                  </Badge>
                </div>
              )}

              <h1 className="font-display text-[25px] leading-[1.16] sm:text-4xl lg:text-[46px] lg:leading-[1.1] font-extrabold tracking-tight text-zinc-900 dark:text-white mb-4">
                {settings?.heroTitle ||
                  "Full-Stack Software Engineer building scalable web platforms & custom CMS architectures."}
              </h1>

              <p className="text-[13px] sm:text-base max-w-xl leading-relaxed text-zinc-600 dark:text-zinc-400 mb-6">
                {settings?.heroSubtitle ||
                  "Specializing in Next.js, React, TypeScript, Node.js, Laravel/PHP, PostgreSQL, Redis, and Docker — crafting high-performance storefronts, secure authentication systems, and resilient APIs."}
              </p>

              {/* Primary CTAs */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 mb-6">
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-auto py-2.5 px-4 md:py-3 md:px-6 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs md:text-sm font-semibold hover:opacity-95 active:scale-[0.99] transition shadow-lg shadow-indigo-500/15 gap-2"
                  )}
                >
                  <span>Start a Project</span>
                  <span>→</span>
                </Link>
                <a
                  href="/api/resume"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-auto py-2.5 px-4 md:py-3 md:px-5 rounded-xl bento-card bento-card-interactive text-zinc-800 dark:text-zinc-200 text-xs md:text-sm font-medium gap-2"
                  )}
                >
                  <span className="text-emerald-500">↓</span>
                  <span>Download Resume</span>
                </a>
              </div>

              {/* 3-Column Bento KPI Strip */}
              <div className="grid grid-cols-3 gap-2.5 max-w-lg">
                <Card className="gap-0 ring-0 p-3 rounded-2xl bento-card text-center">
                  <div className="font-mono text-[13px] md:text-lg font-bold text-emerald-600 dark:text-emerald-400">
                    Next.js 16
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                    &amp; React 19
                  </div>
                </Card>
                <Card className="gap-0 ring-0 p-3 rounded-2xl bento-card text-center">
                  <div className="font-mono text-[13px] md:text-lg font-bold text-zinc-900 dark:text-white">
                    Full-Stack
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Node &amp; Laravel
                  </div>
                </Card>
                <Card className="gap-0 ring-0 p-3 rounded-2xl bento-card text-center">
                  <div className="font-mono text-[13px] md:text-lg font-bold text-indigo-600 dark:text-indigo-400">
                    PostgreSQL
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Redis &amp; Docker
                  </div>
                </Card>
              </div>
            </div>

            {/* Right Desktop Engineering Stack Overview Card */}
            <div className="hidden lg:block lg:col-span-5">
              <Card className="gap-0 ring-0 p-5 rounded-3xl bento-card shadow-2xl">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-200/70 dark:border-white/[0.07]">
                  <span className="font-display text-xs font-bold tracking-tight text-zinc-900 dark:text-white">
                    Engineering Stack Overview
                  </span>
                  <Badge
                    variant="outline"
                    className="h-auto px-2 py-0.5 rounded bg-emerald-500/10 border-emerald-500/25 text-emerald-600 dark:text-emerald-400 font-mono text-[10px]"
                  >
                    Production Ready
                  </Badge>
                </div>

                <div className="mb-3.5">
                  <ProjectDiagram
                    accent="indigo"
                    title="Full-Stack Architecture"
                    centerMetric="Full-Stack"
                    leftLabel="FRONTEND"
                    rightLabel="BACKEND"
                    heightClass="h-28"
                  />
                </div>

                <div className="space-y-2 font-mono text-[11px] text-zinc-600 dark:text-zinc-300 bg-zinc-50 dark:bg-obsidian-950 p-3.5 rounded-2xl border border-zinc-200/80 dark:border-white/[0.06]">
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-500 dark:text-zinc-400">Architecture</span>
                    <span className="text-indigo-600 dark:text-indigo-400">
                      Full-Stack Architecture
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-500 dark:text-zinc-400">Frontend</span>
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Next.js &amp; React
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-500 dark:text-zinc-400">Backend</span>
                    <span className="text-cyan-600 dark:text-cyan-400">
                      Node.js &amp; Laravel
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-500 dark:text-zinc-400">Database</span>
                    <span className="text-zinc-800 dark:text-zinc-200">
                      PostgreSQL &amp; Redis
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-500 dark:text-zinc-400">Cloud</span>
                    <span className="text-zinc-800 dark:text-zinc-200">
                      Docker, Cloudinary &amp; AWS
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Case Studies */}
      <section className="border-b border-zinc-200/70 dark:border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-14">
          <div className="flex items-end justify-between mb-6">
            <div>
              <div className="font-mono text-[10.5px] uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
                Selected Work
              </div>
              <h2 className="font-display text-base md:text-2xl font-bold text-zinc-900 dark:text-white mt-0.5">
                Featured Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-white/[0.06] hover:bg-zinc-200/70 dark:hover:bg-white/10 text-xs font-medium text-zinc-700 dark:text-zinc-300 transition"
            >
              View All ({projects.length}) →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 md:gap-6">
            {displayProjects.map((project) => {
              const accent = getProjectAccent(project.category, project.slug);
              const metricLabel = project.metrics
                ? project.metrics.split("·")[0].trim()
                : "Production";
              return (
                <Card
                  key={project.id}
                  className="gap-0 ring-0 p-4 sm:p-5 rounded-2xl bento-card bento-card-interactive flex flex-col justify-between"
                >
                  <div>
                    <div className="mb-3.5">
                      <ProjectDiagram
                        accent={accent}
                        title={project.title}
                        centerMetric={metricLabel.slice(0, 14)}
                        heightClass="h-24 sm:h-28"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-2">
                      <Badge
                        variant="secondary"
                        className="h-auto px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.07] text-zinc-700 dark:text-zinc-300 text-[10.5px] font-medium"
                      >
                        {project.category}
                      </Badge>
                      {project.metrics && (
                        <Badge
                          variant="outline"
                          className="h-auto px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25 font-mono text-[10.5px] font-semibold truncate"
                        >
                          {metricLabel}
                        </Badge>
                      )}
                    </div>

                    <h3 className="font-display text-[15px] sm:text-base font-bold text-zinc-900 dark:text-white mb-1.5">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hover:text-indigo-500 dark:hover:text-indigo-400 transition"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-3.5">
                      {project.summary}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-3.5">
                      {project.techStack.map((t) => (
                        <Badge
                          key={t}
                          variant="outline"
                          className="h-auto px-2 py-0.5 rounded bg-zinc-100/80 dark:bg-white/[0.05] border-zinc-200/70 dark:border-white/[0.06] font-mono text-[10px] font-normal text-zinc-700 dark:text-zinc-300"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-zinc-100 dark:border-white/[0.07] flex items-center justify-between">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                      >
                        <span>Inspect Case Study</span>
                        <span>→</span>
                      </Link>

                      <div className="flex items-center gap-1">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="GitHub Repository"
                            className="p-1.5 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition"
                          >
                            <svg
                              className="w-3.5 h-3.5"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M12 .5C5.37.5 0 5.78 0 12.29c0 5.21 3.43 9.63 8.2 11.19.6.11.82-.26.82-.57v-2.02c-3.34.72-4.04-1.58-4.04-1.58-.55-1.36-1.33-1.72-1.33-1.72-1.09-.73.08-.72.08-.72 1.2.08 1.84 1.22 1.84 1.22 1.07 1.81 2.81 1.29 3.5.98.11-.76.42-1.29.76-1.58-2.67-.3-5.47-1.31-5.47-5.85 0-1.29.47-2.35 1.24-3.18-.12-.3-.54-1.51.12-3.14 0 0 1.01-.32 3.3 1.21a11.6 11.6 0 0 1 6 0c2.29-1.53 3.3-1.21 3.3-1.21.66 1.63.24 2.84.12 3.14.77.83 1.24 1.89 1.24 3.18 0 4.55-2.81 5.55-5.48 5.84.43.37.81 1.09.81 2.2v3.26c0 .31.22.68.82.57C20.57 21.92 24 17.5 24 12.29 24 5.78 18.63.5 12 .5z" />
                            </svg>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Live Application"
                            className="p-1.5 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition"
                          >
                            <svg
                              className="w-3.5 h-3.5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M14 5h5v5m0-5L10 14M19 14v5H5V5h5"
                              />
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Engineering Services */}
      <section className="border-b border-zinc-200/70 dark:border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-14">
          <div className="flex items-end justify-between mb-6">
            <div>
              <div className="font-mono text-[10.5px] uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                Capabilities
              </div>
              <h2 className="font-display text-base md:text-2xl font-bold text-zinc-900 dark:text-white mt-0.5">
                Engineering Services
              </h2>
            </div>
            <Link
              href="/services"
              className="text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition"
            >
              Engagement Models →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 md:gap-5">
            {services.map((s, idx) => (
              <Card
                key={s.id}
                className="gap-0 ring-0 p-4 sm:p-5 rounded-2xl bento-card flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <Badge
                      variant="secondary"
                      className="h-auto px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 font-mono text-[10.5px] font-semibold"
                    >
                      0{idx + 1}
                    </Badge>
                    <span className="font-mono text-[10.5px] text-zinc-400">
                      {s.icon && s.icon.includes("Week") ? s.icon : "2–4 Wks"}
                    </span>
                  </div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-zinc-900 dark:text-white mb-1.5">
                    {s.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 mb-4">
                    {s.description}
                  </p>
                </div>
                {s.features && s.features.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {s.features.map((f, i) => (
                      <Badge
                        key={i}
                        variant="secondary"
                        className="h-auto px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 font-mono text-[10px] font-normal"
                      >
                        {f}
                      </Badge>
                    ))}
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Technical Stack Matrix */}
      <section className="border-b border-zinc-200/70 dark:border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-14">
          <div className="mb-6">
            <div className="font-mono text-[10.5px] uppercase tracking-widest text-zinc-400">
              Skills &amp; Tools
            </div>
            <h2 className="font-display text-base md:text-2xl font-bold text-zinc-900 dark:text-white mt-0.5">
              Technical Stack
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5">
            {Object.entries(skillsByCategory).map(([category, catSkills]) => (
              <Card
                key={category}
                className="gap-0 ring-0 p-4 sm:p-5 rounded-2xl bento-card"
              >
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
        </div>
      </section>

      {/* 5. Career Experience & Client Endorsements */}
      <section className="border-b border-zinc-200/70 dark:border-white/[0.07]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left: Career Timeline */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-widest text-zinc-400">
                  Background
                </div>
                <h2 className="font-display text-base md:text-xl font-bold text-zinc-900 dark:text-white">
                  Experience &amp; Education
                </h2>
              </div>
              <Link
                href="/about"
                className="text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition"
              >
                About Me →
              </Link>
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

          {/* Right: Client Endorsements */}
          {testimonials.length > 0 && (
            <div className="lg:col-span-5">
              <TestimonialsCarousel testimonials={testimonials} />
            </div>
          )}
        </div>
      </section>

      {/* 6. Latest Writing */}
      {displayPosts.length > 0 && (
        <section className="border-b border-zinc-200/70 dark:border-white/[0.07]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-14">
            <div className="flex items-end justify-between mb-6">
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-widest text-zinc-400">
                  Technical Notes
                </div>
                <h2 className="font-display text-base md:text-2xl font-bold text-zinc-900 dark:text-white mt-0.5">
                  Latest Writing
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition"
              >
                All Posts →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 md:gap-5">
              {displayPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group block"
                >
                  <Card className="h-full gap-0 ring-0 w-full p-4 sm:p-5 rounded-2xl bento-card bento-card-interactive text-left flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[10.5px] text-zinc-400 mb-2">
                        <span>{formatDate(post.publishedAt)}</span>
                        <span>{post.views.toLocaleString()} views</span>
                      </div>
                      <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-white group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors leading-snug mb-2">
                        {post.title}
                      </h3>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 mb-3.5">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 3).map(({ tag }) => (
                        <Badge
                          key={tag.id}
                          variant="secondary"
                          className="h-auto px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300 font-mono text-[10px] font-normal"
                        >
                          #{tag.name}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Embedded Project CTA Banner */}
      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4 md:py-14">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-900 to-indigo-950 text-white border border-white/10 shadow-2xl flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-8">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-emerald-400 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Available for New Projects</span>
              </div>
              <h3 className="font-display text-base md:text-2xl font-bold mb-1.5">
                Ready to build your next product?
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-lg">
                Share your scope, architecture goals, or target launch date.
              </p>
            </div>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "w-full md:w-auto shrink-0 h-auto py-2.5 px-4 md:py-3.5 md:px-6 rounded-xl bg-white text-zinc-950 text-xs md:text-sm font-semibold text-center hover:bg-zinc-100 transition"
              )}
            >
              Get in Touch →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
