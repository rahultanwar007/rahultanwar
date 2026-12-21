import type { Metadata } from "next";
import {
  Lock,
  MessageCircle,
  Search,
  Smartphone,
  Zap,
} from "lucide-react";
import { BRAND_NAME } from "@/lib/brand";
import { SectionHeader } from "@/components/site/section-header";
import { IconBadge } from "@/components/site/service-icon";
import { HealthCheckForm } from "@/components/site/health-check-form";
import { CtaStrip } from "@/components/site/cta-strip";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: `Free Website Health Check | ${BRAND_NAME}`,
  description:
    "Check how fast your website opens on a phone, whether customers can find you on Google, and if it is easy to message you.",
  alternates: {
    canonical: "/check",
  },
  openGraph: {
    title: `Free Website Health Check | ${BRAND_NAME}`,
    description:
      "Get a plain-English report card for your business website in 10 seconds.",
    url: "/check",
  },
};

const WHAT_WE_CHECK = [
  {
    icon: Zap,
    title: "Mobile speed",
    description: "Measures how quickly your page opens on a real phone.",
  },
  {
    icon: Lock,
    title: "Security padlock",
    description: "Checks that visitors don't see a 'Not Secure' warning.",
  },
  {
    icon: Search,
    title: "Google readiness",
    description: "Confirms Google can read your title, summary, and site map.",
  },
  {
    icon: Smartphone,
    title: "Phone screen fit",
    description: "Verifies your layout resizes cleanly without pinching.",
  },
  {
    icon: MessageCircle,
    title: "Easy enquiry buttons",
    description: "Looks for clear WhatsApp or tap-to-call links for customers.",
  },
] as const;

export default function WebsiteHealthCheckPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
          <SectionHeader
            eyebrow="Free Website Check"
            title="Is your website bringing you customers — or turning them away?"
            intro="Enter your website address to get a clear, plain-English report card in about 10 seconds."
            className="mb-8"
          />

          <Card className="gap-0 ring-0 rounded-3xl bento-card p-5 sm:p-8">
            <HealthCheckForm />
          </Card>
        </div>
      </section>

      <section className="border-b border-border bg-secondary/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <SectionHeader
            eyebrow="What We Check"
            title="Five things every customer notices first"
            intro="No technical jargon — just the checks that decide whether a visitor messages you."
            className="mb-8"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {WHAT_WE_CHECK.map(({ icon, title, description }) => (
              <Card
                key={title}
                className="gap-0 ring-0 p-5 rounded-2xl bento-card space-y-3"
              >
                <IconBadge icon={icon} size="md" />
                <h2 className="font-display text-base font-bold text-foreground">
                  {title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <CtaStrip
            title="Want us to fix what's slowing your site down?"
            description="Send your report on WhatsApp and we'll tell you the quickest wins in plain English."
            whatsappMessage="Hi, I'd like help improving my business website."
          />
        </div>
      </section>
    </div>
  );
}
