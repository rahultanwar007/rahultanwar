import React from "react";

export function PersonJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Rahul Tanwar",
    url: "https://rahultanwar.dev",
    jobTitle: "Software Engineer & Freelance Full-Stack Developer",
    sameAs: [
      "https://github.com/rahultanwar",
      "https://linkedin.com/in/rahultanwar",
    ],
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Cloud Architectures",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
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
    image: imageUrl || "https://rahultanwar.dev/og.png",
    author: {
      "@type": "Person",
      name: "Rahul Tanwar",
      url: "https://rahultanwar.dev",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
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
      "@type": "Person",
      name: "Rahul Tanwar",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

