import React from "react";

function safeJsonLd(schema: unknown): string {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}
import {
  BRAND_LOCATION,
  BRAND_LOGO_URL,
  BRAND_NAME,
  BRAND_SOCIALS,
  BRAND_TAGLINE,
  CONTACT_EMAIL,
  OWNER_NAME,
  SITE_URL,
} from "@/lib/brand";

export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND_NAME,
    description: BRAND_TAGLINE,
    url: SITE_URL,
    logo: BRAND_LOGO_URL,
    email: CONTACT_EMAIL,
    founder: {
      "@type": "Person",
      name: OWNER_NAME,
    },
    address: {
      "@type": "PostalAddress",
      addressRegion: BRAND_LOCATION,
      addressCountry: "IN",
    },
    sameAs: [BRAND_SOCIALS.github, BRAND_SOCIALS.linkedin],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
    />
  );
}

export function PersonJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: OWNER_NAME,
    url: SITE_URL,
    image: BRAND_LOGO_URL,
    jobTitle: `Founder at ${BRAND_NAME}`,
    worksFor: {
      "@type": "Organization",
      name: BRAND_NAME,
      url: SITE_URL,
    },
    sameAs: [BRAND_SOCIALS.github, BRAND_SOCIALS.linkedin],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
    />
  );
}

export function ArticleJsonLd({
  title,
  description,
  publishedAt,
  url,
  imageUrl,
}: {
  title: string;
  description: string;
  publishedAt: string;
  url: string;
  imageUrl?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished: publishedAt,
    dateModified: publishedAt,
    url,
    image: imageUrl || `${SITE_URL}/opengraph-image`,
    author: {
      "@type": "Person",
      name: OWNER_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: BRAND_NAME,
      logo: {
        "@type": "ImageObject",
        url: BRAND_LOGO_URL,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
    />
  );
}

export function ProjectJsonLd({
  title,
  description,
  url,
}: {
  title: string;
  description: string;
  url: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description,
    url,
    creator: {
      "@type": "Organization",
      name: BRAND_NAME,
      url: SITE_URL,
    },
    author: {
      "@type": "Person",
      name: OWNER_NAME,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
    />
  );
}
