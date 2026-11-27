"use client";

import { useState } from "react";
import Link from "next/link";
import { subscribeNewsletter } from "@/lib/actions/newsletter";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/site/brand-logo";

export function Footer({
  email = "rahul@tnwr.in",
  githubUrl = "https://github.com/rahultanwar007",
  linkedinUrl = "https://linkedin.com/in/rahultanwar",
}: {
  email?: string;
  githubUrl?: string;
  linkedinUrl?: string;
}) {
  const [subEmail, setSubEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);

  async function handleSubscribe() {
    const trimmed = subEmail.trim();
    if (!trimmed) {
      toast.error("Please enter your email address.");
      return;
    }

    setSubscribing(true);
    try {
      const res = await subscribeNewsletter(trimmed);
      if (!res.success) {
        toast.error(res.error || "Could not subscribe.");
        return;
      }
      setSubEmail("");
      toast.success("Subscribed to the newsletter!");
    } catch {
      toast.error("Could not subscribe at this time.");
    } finally {
      setSubscribing(false);
    }
  }

  return (
    <footer className="border-t border-border bg-secondary/70 dark:bg-card/80 pb-20 md:pb-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-8 mb-6">
          <div>
            <div className="font-display text-xs sm:text-sm font-bold text-foreground mb-1">
              Engineering Newsletter
            </div>
            <p className="text-[11px] sm:text-xs text-muted-foreground">
              Notes on full-stack engineering, architecture, and Next.js. Zero noise.
            </p>
          </div>
          <div className="flex gap-2 w-full md:max-w-sm">
            <Input
              type="text"
              inputMode="email"
              value={subEmail}
              onChange={(e) => setSubEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSubscribe();
                }
              }}
              placeholder="you@domain.com"
              aria-label="Newsletter email address"
              disabled={subscribing}
              className="flex-1 min-w-0 h-9 px-3.5 py-2 rounded-xl bento-card text-xs text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-0"
            />
            <Button
              type="button"
              onClick={handleSubscribe}
              disabled={subscribing}
              className="shrink-0 h-9 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition disabled:opacity-60"
            >
              {subscribing ? "Saving..." : "Subscribe"}
            </Button>
          </div>
        </div>

        <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3 text-[11px] text-muted-foreground">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <a
              href="/api/resume"
              className="hover:text-foreground transition"
            >
              Resume
            </a>
            <Link
              href="/feed.xml"
              className="hover:text-foreground transition"
            >
              RSS Feed
            </Link>
            <a
              href={`mailto:${email}`}
              className="hover:text-foreground transition"
            >
              Email
            </a>
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition"
            >
              GitHub
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition"
            >
              LinkedIn
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/" aria-label="Rahul Tanwar — Home" className="group">
              <BrandLogo size="sm" />
            </Link>
            <span className="text-xs text-muted-foreground">© 2026 Rahul Tanwar</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
