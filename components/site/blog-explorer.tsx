"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  formatPublicPost,
  isUnoptimizedBlogImageSrc,
} from "@/lib/content/blog";
import { ThemedCoverImage } from "@/components/site/split-section";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export interface BlogPostSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  readingTime: string | null;
  views?: number;
  likes?: number;
  publishedAt: Date | string | null;
  coverMedia?: { url: string; alt?: string | null } | null;
  tags: { tag: { id: string; slug: string; name: string } }[];
}

export interface BlogTagSummary {
  id: string;
  slug: string;
  name: string;
  _count: { posts: number };
}

function formatDate(d: Date | string | null) {
  if (!d) return "Recently";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(d));
}

export function BlogExplorer({
  posts,
  initialTag,
}: {
  posts: BlogPostSummary[];
  tags?: BlogTagSummary[];
  initialTag?: string;
}) {
  const annotated = useMemo(
    () =>
      posts.map((post) => ({
        post,
        display: formatPublicPost(post),
      })),
    [posts]
  );

  const topicFilters = useMemo(() => {
    const map = new Map<
      string,
      { slug: string; label: string; count: number; rawSlugs: Set<string> }
    >();

    for (const { display } of annotated) {
      for (const tag of display.tags) {
        const existing = map.get(tag.slug);
        if (existing) {
          existing.count += 1;
          for (const raw of tag.rawSlugs) {
            existing.rawSlugs.add(raw);
          }
        } else {
          map.set(tag.slug, {
            slug: tag.slug,
            label: tag.label,
            count: 1,
            rawSlugs: new Set(tag.rawSlugs),
          });
        }
      }
    }

    return Array.from(map.values());
  }, [annotated]);

  const resolvedInitialTag = useMemo(() => {
    const needle = initialTag?.trim().toLowerCase();
    if (!needle) return "All";
    const matched = topicFilters.find(
      (topic) =>
        topic.slug === needle ||
        topic.label.toLowerCase() === needle ||
        topic.rawSlugs.has(needle)
    );
    return matched ? matched.slug : "All";
  }, [initialTag, topicFilters]);

  const [activeTag, setActiveTag] = useState(resolvedInitialTag);
  const [search, setSearch] = useState("");

  const filtered = annotated.filter(({ display }) => {
    const matchTag =
      activeTag === "All" ||
      display.tags.some(
        (tag) =>
          tag.slug === activeTag ||
          tag.label === activeTag ||
          tag.rawSlugs.includes(activeTag.toLowerCase())
      );

    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      display.title.toLowerCase().includes(q) ||
      display.cardExcerpt.toLowerCase().includes(q) ||
      display.tags.some((tag) => tag.label.toLowerCase().includes(q));

    return matchTag && matchSearch;
  });

  return (
    <div>
      {/* Topic Filter Pills & Search */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4 pb-5 mb-6 border-b border-border">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setActiveTag("All")}
            className={`shrink-0 h-auto px-3.5 py-1.5 rounded-full text-sm font-medium transition ${
              activeTag === "All"
                ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                : "bento-card text-muted-foreground hover:text-foreground hover:border-primary/40"
            }`}
          >
            All Guides{" "}
            <span className="font-mono text-sm opacity-75">
              ({posts.length})
            </span>
          </Button>

          {topicFilters.map((topic) => {
            const isSelected = activeTag === topic.slug;
            return (
              <Button
                key={topic.slug}
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setActiveTag(topic.slug)}
                className={`shrink-0 h-auto px-3.5 py-1.5 rounded-full text-sm font-medium transition ${
                  isSelected
                    ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                    : "bento-card text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                {topic.label}{" "}
                <span className="font-mono text-sm opacity-75">
                  ({topic.count})
                </span>
              </Button>
            );
          })}
        </div>

        <Input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search guides..."
          aria-label="Search blog articles"
          className="w-full md:max-w-xs h-10 px-3.5 py-2.5 rounded-xl bg-background border-border text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-0 transition-colors"
        />
      </div>

      {/* Article Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {filtered.map(({ post, display }, index) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group block"
          >
            <Card className="h-full gap-0 ring-0 p-4 sm:p-5 rounded-2xl bento-card bento-card-interactive text-left flex flex-col justify-between">
              <div>
                <div className="rounded-xl overflow-hidden border border-border bg-secondary/30 aspect-[16/10] mb-4">
                  <ThemedCoverImage
                    src={display.imageSrc}
                    alt={display.imageAlt}
                    width={display.hasCoverPhoto ? 1200 : 800}
                    height={display.hasCoverPhoto ? 630 : 600}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                    preload={index === 0}
                    loading={index === 0 ? undefined : "lazy"}
                    unoptimized={isUnoptimizedBlogImageSrc(display.imageSrc)}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 font-mono text-sm text-muted-foreground mb-2">
                  <span>{formatDate(post.publishedAt)}</span>
                  <span>{post.readingTime || "3 min read"}</span>
                </div>

                <h2 className="font-display text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug mb-1.5">
                  {display.title}
                </h2>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {display.cardExcerpt}
                </p>
              </div>

              <div className="space-y-3 pt-1">
                {display.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {display.tags.map((tag) => (
                      <Badge
                        key={tag.slug}
                        variant="secondary"
                        className="h-auto px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground text-sm font-normal"
                      >
                        {tag.label}
                      </Badge>
                    ))}
                  </div>
                )}

                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  <span>Read guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>
            </Card>
          </Link>
        ))}

        {filtered.length === 0 && (
          <Card className="col-span-full gap-2 ring-0 p-10 rounded-2xl bento-card text-center">
            <p className="text-sm text-muted-foreground">
              No guides found matching your filter.
            </p>
            <div>
              <Button
                type="button"
                variant="link"
                onClick={() => {
                  setActiveTag("All");
                  setSearch("");
                }}
                className="text-sm font-semibold text-primary h-auto p-0"
              >
                Reset filters
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
