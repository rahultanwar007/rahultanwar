import { Suspense } from "react";
import { ContactForm, CopyEmailCard } from "@/components/site/contact-form";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { getSiteSettings } from "@/lib/queries/site";

export const metadata = {
  title: "Project Inquiry & Contact | Rahul Tanwar",
  description:
    "Submit a project brief or reach Rahul Tanwar directly for startup MVP sprints, full-stack engineering, and technical audits.",
};

const FAQS = [
  {
    q: "What is your typical kickoff timeline?",
    a: "Most engagements start within 5–7 business days after a brief architectural scoping call.",
  },
  {
    q: "Do you work with existing engineering teams?",
    a: "Yes—I embed directly into your GitHub, Linear, and Slack workflows with daily async updates.",
  },
  {
    q: "Who owns the code and IP?",
    a: "You retain 100% ownership of all repositories, infrastructure configurations, and documentation.",
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams?: Promise<{ type?: string }>;
}) {
  const settings = await getSiteSettings();
  const contactEmail = settings?.email || "tanwar.rahul95@gmail.com";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-6 md:py-12">
      <div className="font-mono text-[10.5px] text-emerald-500 mb-1">
        /contact
      </div>
      <h1 className="font-display text-xl md:text-3xl font-extrabold text-zinc-900 dark:text-white mb-1.5">
        Project Inquiry &amp; Contact
      </h1>
      <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mb-6">
        Submissions sync directly into the Admin Inquiries Inbox.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Channels & FAQ */}
        <div className="lg:col-span-5 space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 lg:gap-3">
            <CopyEmailCard email={contactEmail} />
            <div className="p-3.5 rounded-2xl bento-card">
              <div className="font-mono text-[10px] uppercase text-zinc-400">
                Response SLA
              </div>
              <div className="text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">
                &lt; 24 Hours · IN
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="font-mono text-[10.5px] uppercase tracking-widest text-zinc-400">
              Frequently Asked
            </div>
            <FaqAccordion faqs={FAQS} />
          </div>
        </div>

        {/* Right: Interactive Inquiry Form */}
        <div className="lg:col-span-7 p-4 sm:p-6 rounded-2xl bento-card">
          <Suspense
            fallback={
              <div className="h-72 rounded-xl bg-zinc-100 dark:bg-white/5 animate-pulse" />
            }
          >
            <ContactFormWrapper searchParams={searchParams} />
          </Suspense>
        </div>
      </div>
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
