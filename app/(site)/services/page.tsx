import Link from "next/link";
import { getServicesData } from "@/lib/queries/site";
import { buttonVariants } from "@/components/ui/button";
import { CheckCircle2, ChevronRight } from "lucide-react";

export const metadata = {
  title: "Services & Engineering Capabilities | Rahul Tanwar",
  description:
    "Full-stack software engineering services: startup MVP development, API and backend architecture, Next.js web applications, and performance tuning.",
};

export default async function ServicesPage() {
  const services = await getServicesData();

  const engagementModels = [
    {
      title: "Startup MVP Sprint",
      duration: "2 - 4 Weeks",
      description:
        "Fast-paced sprint turning product specifications or Figma wireframes into a deployed, production-ready MVP with auth, database, and payment integration.",
      features: [
        "Complete Next.js App Router architecture",
        "PostgreSQL database design & migrations",
        "Authentication & role management",
        "Pluggable media/file storage",
        "Deployment to Docker / VPS / Cloud",
      ],
    },
    {
      title: "Full-Stack Feature Development",
      duration: "Flexible / Milestone-based",
      description:
        "Augmenting your current engineering team to build complex full-stack features, refactor performance bottlenecks, or implement critical integrations.",
      features: [
        "Type-safe end-to-end APIs",
        "Database query optimization & indexing",
        "Background job & queue integration",
        "Automated unit & integration tests",
        "Clean, documented code handover",
      ],
    },
    {
      title: "Technical Advisory & Code Audit",
      duration: "Ad-hoc / Weekly",
      description:
        "In-depth architectural review of your existing web application codebase, identifying scalability bottlenecks, SEO gaps, and security risks.",
      features: [
        "Lighthouse & Core Web Vitals audit",
        "Database schema & query review",
        "Security & authentication analysis",
        "Concrete, actionable fix roadmap",
      ],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-20">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
          Offerings
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Software Engineering Services
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          I partner with early-stage founders, agencies, and engineering teams to design, build, and ship robust full-stack applications on modern cloud infrastructure.
        </p>
      </div>

      {/* Services Grid */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Core Capabilities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <div
              key={service.id}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-bold text-slate-900">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {service.features && service.features.length > 0 && (
                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                  {service.features.map((f, i) => (
                    <span
                      key={i}
                      className="text-xs bg-slate-50 text-slate-700 px-2.5 py-1 rounded-md border border-slate-100"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Engagement Models */}
      <section className="space-y-8 pt-8 border-t border-slate-200">
        <div>
          <div className="text-xs font-bold text-blue-600 uppercase tracking-wider">
            Collaboration
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
            Engagement Formats
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {engagementModels.map((model) => (
            <div
              key={model.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
                  {model.duration}
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {model.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {model.description}
                </p>

                <ul className="space-y-2 pt-2 border-t border-slate-100">
                  {model.features.map((feat, i) => (
                    <li
                      key={i}
                      className="text-xs text-slate-600 flex items-start"
                    >
                      <CheckCircle2 className="mr-2 h-3.5 w-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4">
                <Link
                  href="/contact"
                  className={buttonVariants({
                    variant: "outline",
                    size: "sm",
                    className: "w-full justify-center",
                  })}
                >
                  Inquire About This
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <div className="rounded-3xl border border-slate-200 bg-slate-900 text-white p-8 sm:p-12 text-center space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Ready to kick off your project?
        </h2>
        <p className="text-sm text-slate-400 max-w-lg mx-auto">
          Share your product requirements and timeline. I provide upfront estimates with zero obligation.
        </p>
        <div className="pt-2">
          <Link
            href="/contact"
            className={buttonVariants({
              className:
                "bg-blue-600 hover:bg-blue-500 text-white font-medium inline-flex items-center",
            })}
          >
            <span>Start a Project</span>
            <ChevronRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
