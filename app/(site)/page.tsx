import Link from "next/link";
import { getHomepageData } from "@/lib/queries/site";
import { ContactForm } from "@/components/site/contact-form";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  ChevronRight,
  Star,
  Clock,
  CheckCircle2,
  ExternalLink,
  Terminal,
} from "lucide-react";

export const metadata = {
  title: "Rahul Tanwar | Software Engineer & Freelance Developer",
  description:
    "Full-stack software engineer building production-grade web applications, startup MVPs, and scalable cloud architectures with Next.js, TypeScript, and PostgreSQL.",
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

  // Group skills by category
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
    <div className="space-y-24 sm:space-y-32 pb-24">
      {/* 1. Hero Section */}
      <section className="relative pt-12 sm:pt-20 pb-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="flex flex-col items-start max-w-3xl space-y-6">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/60 text-xs font-semibold text-blue-700">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            <span>Full-Stack Software Engineer</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            {settings?.heroTitle ||
              "Building High-Performance Web Apps & Startup MVPs"}
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed font-normal">
            {settings?.heroSubtitle ||
              "I help founders, startups, and growing teams transform ideas into production-ready full-stack applications with clean code, scalable architecture, and pixel-perfect design."}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/projects"
              className={buttonVariants({
                size: "lg",
                className:
                  "bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-md shadow-blue-500/20 px-6 py-2.5 rounded-xl text-sm flex items-center",
              })}
            >
              <span>View Selected Work</span>
              <ChevronRight className="ml-1 h-4 w-4" />
            </Link>

            <Link
              href="/contact"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "border-slate-300 text-slate-700 hover:bg-slate-50 font-medium px-6 py-2.5 rounded-xl text-sm",
              })}
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-10 border-t border-slate-200">
          <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-100">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              1+
            </div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Years Production Exp.
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-100">
            <div className="text-2xl sm:text-3xl font-extrabold text-blue-600">
              {projects.length}+
            </div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Shipped Projects
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-100">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              100%
            </div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              On-Time Delivery
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-100">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              &lt; 24h
            </div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Guaranteed Response
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Projects */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
              Portfolio
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
              Featured Work
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            <span>Browse all projects</span>
            <ChevronRight className="ml-1 h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md hover:border-slate-300 transition-all"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <Badge
                  variant="outline"
                  className="bg-slate-50 text-slate-600 border-slate-200 uppercase text-[10px] tracking-wider"
                >
                  {project.category}
                </Badge>
                {project.metrics && (
                  <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                    {project.metrics}
                  </span>
                )}
              </div>

              <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h3>

              <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">
                {project.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 my-4">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-sm">
                <Link
                  href={`/projects/${project.slug}`}
                  className="font-medium text-slate-900 hover:text-blue-600 flex items-center"
                >
                  <span>Case Study</span>
                  <ChevronRight className="ml-1 h-3.5 w-3.5" />
                </Link>

                <div className="flex items-center space-x-3 text-slate-500">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-slate-900 flex items-center text-xs"
                    >
                      <Terminal className="mr-1 h-3.5 w-3.5" />
                      Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-blue-600 flex items-center text-xs font-medium"
                    >
                      <ExternalLink className="mr-1 h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Services Section */}
      <section className="bg-slate-50/70 border-y border-slate-200/80 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl">
            <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
              Services
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
              How I Can Help Your Team
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              From greenfield MVP development to API architectures and performance optimization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <div
                key={service.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-slate-300 transition-all flex flex-col"
              >
                <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold mb-4">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed flex-1">
                  {service.description}
                </p>
                {service.features && service.features.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-1">
                    {service.features.map((f, i) => (
                      <span
                        key={i}
                        className="text-[10px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded font-medium border border-slate-100"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Skills & Technical Stack */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
            Expertise
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
            Technical Arsenal
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Core technologies I use daily to build robust, scalable applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(skillsByCategory).map(([category, catSkills]) => (
            <div
              key={category}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
            >
              <h3 className="font-bold text-slate-900 uppercase text-xs tracking-wider pb-2 border-b border-slate-100">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {catSkills.map((s) => (
                  <span
                    key={s.id}
                    className="text-xs bg-slate-50 text-slate-700 border border-slate-200/80 px-2.5 py-1 rounded-lg font-medium"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Experience Timeline */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
            Career
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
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

      {/* 6. Client Testimonials */}
      {testimonials.length > 0 && (
        <section className="bg-slate-50/70 border-y border-slate-200/80 py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div>
              <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                Recommendations
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
                What Collaborators Say
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center space-x-1 text-amber-400">
                      {[...Array(t.rating || 5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed italic">
                      &ldquo;{t.content}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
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
          </div>
        </section>
      )}

      {/* 7. Recent Blog Posts */}
      {recentPosts.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                Writing
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
                Latest Articles
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center"
            >
              <span>View all posts</span>
              <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <div
                key={post.id}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-xs text-slate-400">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{post.readingTime}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {post.tags.slice(0, 2).map(({ tag }) => (
                      <span
                        key={tag.id}
                        className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium"
                      >
                        {tag.name}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-semibold text-blue-600 flex items-center"
                  >
                    Read
                    <ChevronRight className="ml-0.5 h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. Contact Section */}
      <section
        id="contact"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4"
      >
        <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                Get In Touch
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
                Let&apos;s Build Something Remarkable
              </h2>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Have an idea for a web application, startup MVP, or need to augment your engineering team? Send me a message and I&apos;ll get back to you within 24 hours.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center space-x-3 text-sm text-slate-700">
                <div className="h-8 w-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Clock className="h-4 w-4" />
                </div>
                <span>Fast response time (&lt; 24h)</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-slate-700">
                <div className="h-8 w-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <span>Transparent scoping & timeline</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
