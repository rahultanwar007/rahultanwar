import type { Metadata } from "next";
import { Suspense } from "react";
import { getPosts, getAllTags } from "@/lib/queries/site";
import { BRAND_NAME } from "@/lib/brand";
import { BlogExplorer } from "@/components/site/blog-explorer";
import { SectionHeader } from "@/components/site/section-header";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { CtaStrip } from "@/components/site/cta-strip";

export const metadata: Metadata = {
  title: `Blog & Website Guides | ${BRAND_NAME}`,
  description:
    "Plain-English tips on fast websites, Google visibility, and turning visitors into WhatsApp enquiries.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/blog",
    siteName: BRAND_NAME,
    title: `Blog & Website Guides | ${BRAND_NAME}`,
    description:
      "Plain-English tips on fast websites, Google visibility, and turning visitors into WhatsApp enquiries.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog & Website Guides | ${BRAND_NAME}`,
    description:
      "Plain-English tips on fast websites, Google visibility, and turning visitors into WhatsApp enquiries.",
  },
};

export default function BlogPage({
  searchParams,
}: {
  searchParams?: Promise<{ tag?: string }>;
}) {
  return (
    <div>
      {/* 1. Hero Header */}
      <section className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 md:pt-12 md:pb-12">
          <SectionHeader
            as="h1"
            eyebrow="Helpful Guides"
            title="Blog & Website Guides"
            intro="Plain-English tips to help customers find, trust, and message your business."
            action={
              <WhatsAppButton
                message="Hi, I was reading your blog and would like a website for my business."
                className="h-auto py-2.5 px-5 rounded-xl"
              />
            }
          />
        </div>
      </section>

      {/* 2. Guides Explorer */}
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
            <BlogContent searchParams={searchParams} />
          </Suspense>
        </div>
      </section>

      {/* 3. Closing WhatsApp CTA */}
      <section>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
          <CtaStrip
            eyebrow="Ready When You Are"
            title="Want a website that brings you more customers?"
            description="Send a quick message on WhatsApp and tell us about your business."
            whatsappMessage="Hi, I was reading your website guides and would like to discuss my business website."
            primaryLabel="Chat on WhatsApp"
            showSecondaryCta
            secondaryLabel="See our work"
            secondaryHref="/projects"
            variant="dark"
          />
        </div>
      </section>
    </div>
  );
}

async function BlogContent({
  searchParams,
}: {
  searchParams?: Promise<{ tag?: string }>;
}) {
  const params = await searchParams;
  const activeTag = params?.tag;
  const [posts, tags] = await Promise.all([getPosts(), getAllTags()]);

  return <BlogExplorer posts={posts} tags={tags} initialTag={activeTag} />;
}
