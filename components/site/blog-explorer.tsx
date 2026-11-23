"use client";

import { useState } from "react";
import Link from "next/link";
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
  views: number;
  likes: number;
  publishedAt: Date | string | null;
  tags: { tag: { id: string; slug: string; name: string } }[];
}

export interface BlogTagSummary {
  id: string;
  slug: string;
  name: string;
  _count: { posts: number };
}

export function BlogExplorer({
  posts,
  tags,
  initialTag,
}: {
  posts: BlogPostSummary[];
  tags: BlogTagSummary[];
  initialTag?: string;
}) {
  const [activeTag, setActiveTag] = useState(initialTag || "All");
  const [search, setSearch] = useState("");

  const filtered = posts.filter((post) => {
    const matchTag =
      activeTag === "All" ||
      post.tags.some(
        ({ tag }) => tag.slug === activeTag || tag.name === activeTag
      );
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.tags.some(({ tag }) => tag.name.toLowerCase().includes(q));
    return matchTag && matchSearch;
  });

  function formatDate(d: Date | string | null) {
    if (!d) return "Recently";
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(d));
  }

  return (
    <div>
      {/* Filter Pills & Search */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4 pb-4 mb-5 border-b border-zinc-200/70 dark:border-white/[0.07]">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setActiveTag("All")}
            className={`shrink-0 h-auto px-3 py-1.5 rounded-full text-xs font-medium transition ${
              activeTag === "All"
                ? "bg-zinc-900 text-white hover:bg-zinc-900 hover:text-white dark:bg-white dark:text-zinc-950 dark:hover:bg-white dark:hover:text-zinc-950"
                : "bento-card text-zinc-600 dark:text-zinc-300 hover:border-indigo-500/40"
            }`}
          >
            All{" "}
            <span className="font-mono text-[10px] opacity-70">
              ({posts.length})
            </span>
          </Button>

          {tags
            .filter((t) =>
              posts.some((p) => p.tags.some(({ tag }) => tag.slug === t.slug))
            )
            .map((t) => {
              const count = posts.filter((p) =>
                p.tags.some(({ tag }) => tag.slug === t.slug)
              ).length;
              const isSelected = activeTag === t.slug || activeTag === t.name;
              return (
                <Button
                  key={t.id}
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveTag(t.slug)}
                  className={`shrink-0 h-auto px-3 py-1.5 rounded-full text-xs font-medium transition ${
                    isSelected
                      ? "bg-zinc-900 text-white hover:bg-zinc-900 hover:text-white dark:bg-white dark:text-zinc-950 dark:hover:bg-white dark:hover:text-zinc-950"
                      : "bento-card text-zinc-600 dark:text-zinc-300 hover:border-indigo-500/40"
                  }`}
                >
                  {t.name}{" "}
                  <span className="font-mono text-[10px] opacity-70">
                    ({count})
                  </span>
                </Button>
              );
            })}
        </div>

        <Input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search articles..."
          aria-label="Search blog articles"
          className="w-full md:max-w-xs h-10 px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border-zinc-200 dark:border-white/10 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus-visible:border-indigo-500 focus-visible:ring-0 transition-colors"
        />
      </div>

      {/* Article Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">
        {filtered.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
            <Card className="h-full gap-0 ring-0 p-4 sm:p-5 rounded-2xl bento-card bento-card-interactive text-left flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between font-mono text-[10.5px] text-zinc-400 mb-2">
                  <span>
                    {formatDate(post.publishedAt)} ·{" "}
                    {post.readingTime || "4 min read"}
                  </span>
                  <span>
                    {post.views.toLocaleString()} views · ♥ {post.likes}
                  </span>
                </div>

                <h2 className="font-display text-sm sm:text-base font-bold text-zinc-900 dark:text-white group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors leading-snug mb-2">
                  {post.title}
                </h2>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {post.tags.map(({ tag }) => (
                  <Badge
                    key={tag.id}
                    variant="secondary"
                    className="h-auto px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300 font-mono text-[10px] font-normal"
                  >
                    #{tag.name}
                  </Badge>
                ))}
              </div>
            </Card>
          </Link>
        ))}

        {filtered.length === 0 && (
          <Card className="col-span-full gap-2 ring-0 p-10 rounded-2xl bento-card text-center">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              No articles found matching your filter.
            </p>
            <div>
              <Button
                type="button"
                variant="link"
                onClick={() => {
                  setActiveTag("All");
                  setSearch("");
                }}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 h-auto p-0"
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
