import type { Metadata } from "next";
import { Suspense } from "react";
import { getProjects } from "@/lib/queries/site";
import { HI_DICTIONARY } from "@/lib/i18n/dictionaries";
import { ProjectCard } from "@/components/site/project-card";
import { SectionHeader } from "@/components/site/section-header";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { CtaStrip } from "@/components/site/cta-strip";
import { Card } from "@/components/ui/card";

const hi = HI_DICTIONARY.projects;

export const metadata: Metadata = {
  title: hi.seoTitle,
  description: hi.seoDescription,
  alternates: {
    canonical: "/hi/projects",
    languages: {
      en: "/projects",
      hi: "/hi/projects",
    },
  },
  openGraph: {
    type: "website",
    locale: "hi_IN",
    url: "/hi/projects",
    title: hi.seoTitle,
    description: hi.seoDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: hi.seoTitle,
    description: hi.seoDescription,
  },
};

export default function HindiProjectsPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 md:pt-12 md:pb-12">
          <SectionHeader
            as="h1"
            eyebrow={hi.eyebrow}
            title={hi.title}
            intro={hi.intro}
            action={
              <WhatsAppButton
                label={HI_DICTIONARY.home.primaryCta}
                message={hi.ctaMessage}
                className="h-auto py-2.5 px-5 rounded-xl"
              />
            }
          />
        </div>
      </section>

      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <Suspense
            fallback={
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">
                <div className="h-72 bg-muted rounded-3xl" />
                <div className="h-72 bg-muted rounded-3xl" />
              </div>
            }
          >
            <HindiProjectsList />
          </Suspense>
        </div>
      </section>

      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <CtaStrip
            title={hi.ctaTitle}
            description={hi.ctaDescription}
            whatsappMessage={hi.ctaMessage}
            primaryLabel={HI_DICTIONARY.home.primaryCta}
            showSecondaryCta={false}
            variant="dark"
          />
        </div>
      </section>
    </div>
  );
}

async function HindiProjectsList() {
  const projects = await getProjects();

  if (projects.length === 0) {
    return (
      <Card className="gap-0 ring-0 p-6 rounded-2xl bento-card text-sm text-muted-foreground">
        {hi.emptyState}
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {projects.map((project, idx) => (
        <ProjectCard
          key={project.id}
          project={project}
          priority={idx < 2}
        />
      ))}
    </div>
  );
}
