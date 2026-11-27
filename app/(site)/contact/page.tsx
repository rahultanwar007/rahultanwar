import { Suspense } from "react";
import { ContactForm, CopyEmailCard } from "@/components/site/contact-form";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { getSiteSettings } from "@/lib/queries/site";
import { Card } from "@/components/ui/card";
import { env, SITE_EMAIL } from "@/lib/env";

export const metadata = {
  title: "Project Inquiry & Contact | Rahul Tanwar",
  description:
    "Submit a project brief or reach Rahul Tanwar directly for Starter Launch, SEO Growth Pro, AI & Scale Engine packages, or custom full-stack engineering.",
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
  const contactEmail = env.NEXT_EMAIL || settings?.email || SITE_EMAIL;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-6 md:py-12">
      <h1 className="font-display text-xl md:text-3xl font-extrabold text-foreground mb-1.5">
        Project Inquiry &amp; Contact
      </h1>
      <p className="text-xs sm:text-sm text-muted-foreground mb-6">
        Have a project in mind or want to collaborate? Send a message below.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Channels & FAQ */}
        <div className="lg:col-span-5 space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5 lg:gap-3">
            <CopyEmailCard email={contactEmail} />
            <Card className="gap-0 ring-0 p-3.5 rounded-2xl bento-card">
              <div className="font-mono text-[10px] uppercase text-muted-foreground">
                Typical Response Time
              </div>
              <div className="text-xs sm:text-sm font-semibold text-primary mt-0.5">
                Within 24 Hours
              </div>
            </Card>
          </div>

          <div className="space-y-2.5">
            <div className="font-mono text-[10.5px] uppercase tracking-widest text-muted-foreground">
              Frequently Asked
            </div>
            <FaqAccordion faqs={FAQS} />
          </div>
        </div>

        {/* Right: Interactive Inquiry Form */}
        <Card className="lg:col-span-7 gap-0 ring-0 p-4 sm:p-6 rounded-2xl bento-card">
          <Suspense
            fallback={
              <div className="h-72 rounded-xl bg-muted animate-pulse" />
            }
          >
            <ContactFormWrapper
              searchParams={searchParams}
              budgetOptions={settings?.budgetOptions || undefined}
            />
          </Suspense>
        </Card>
      </div>
    </div>
  );
}

async function ContactFormWrapper({
  searchParams,
  budgetOptions,
}: {
  searchParams?: Promise<{ type?: string }>;
  budgetOptions?: string[];
}) {
  const params = await searchParams;
  return (
    <ContactForm
      initialProjectType={params?.type}
      budgetOptions={budgetOptions}
    />
  );
}
