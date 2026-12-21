import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllTags, getPosts } from "@/lib/queries/site";
import { HI_DICTIONARY } from "@/lib/i18n/dictionaries";
import { BlogExplorer } from "@/components/site/blog-explorer";
import { SectionHeader } from "@/components/site/section-header";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { CtaStrip } from "@/components/site/cta-strip";

const hi = HI_DICTIONARY.blog;

export const metadata: Metadata = {
  title: hi.seoTitle,
  description: hi.seoDescription,
  alternates: {
    canonical: "/hi/blog",
    languages: {
      en: "/blog",
      hi: "/hi/blog",
    },
  },
  openGraph: {
    type: "website",
    locale: "hi_IN",
    url: "/hi/blog",
    title: hi.seoTitle,
    description: hi.seoDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: hi.seoTitle,
    description: hi.seoDescription,
  },
};

export default function HindiBlogPage({
  searchParams,
}: {
  searchParams?: Promise<{ tag?: string }>;
}) {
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
              <div className="space-y-4 animate-pulse">
                <div className="h-10 w-full bg-muted rounded-xl" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="h-72 bg-muted rounded-2xl" />
                  <div className="h-72 bg-muted rounded-2xl" />
                  <div className="h-72 bg-muted rounded-2xl" />
                </div>
              </div>
            }
          >
            <HindiBlogContent searchParams={searchParams} />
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
            showSecondaryCta
            secondaryLabel={HI_DICTIONARY.home.secondaryCta}
            secondaryHref="/hi/projects"
            variant="dark"
          />
        </div>
      </section>
    </div>
  );
}

async function HindiBlogContent({
  searchParams,
}: {
  searchParams?: Promise<{ tag?: string }>;
}) {
  const params = await searchParams;
  const activeTag = params?.tag;
  const [posts, tags] = await Promise.all([getPosts(), getAllTags()]);

  return <BlogExplorer posts={posts} tags={tags} initialTag={activeTag} />;
}
