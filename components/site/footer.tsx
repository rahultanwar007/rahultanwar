"use client";

import { useState } from "react";
import Link from "next/link";
import { subscribeNewsletter } from "@/lib/actions/newsletter";
import { toast } from "sonner";

export function Footer({
  email = "tanwar.rahul95@gmail.com",
  githubUrl = "https://github.com/rahultanwar",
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
      toast.success("Subscribed! Synced to Admin Subscribers");
    } catch {
      toast.error("Could not subscribe at this time.");
    } finally {
      setSubscribing(false);
    }
  }

  return (
    <footer className="border-t border-zinc-200/70 dark:border-white/[0.07] bg-zinc-100/60 dark:bg-obsidian-900/60 pb-20 md:pb-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-8 mb-6">
        <div>
        <div className="font-display text-xs sm:text-sm font-bold text-zinc-900 dark:text-white mb-1">
          Systems Engineering Dispatch
        </div>
        <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400">
          Deep dives on distributed systems &amp; Next.js. Zero noise.
        </p>
        </div>
        <div className="flex gap-2 w-full md:max-w-sm">
          <input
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
            placeholder="engineer@domain.com"
            aria-label="Newsletter email address"
            disabled={subscribing}
            className="flex-1 min-w-0 px-3.5 py-2 rounded-xl bento-card text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
          />
          <button
            type="button"
            onClick={handleSubscribe}
            disabled={subscribing}
            className="shrink-0 px-4 py-2 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs font-semibold hover:opacity-90 transition disabled:opacity-60"
          >
            {subscribing ? "Saving..." : "Subscribe"}
          </button>
        </div>
      </div>

      <div className="pt-4 border-t border-zinc-200/70 dark:border-white/[0.07] flex flex-wrap items-center justify-between gap-3 text-[11px] text-zinc-500 dark:text-zinc-400">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[10.5px]">
          <a
            href="/api/resume"
            className="hover:text-zinc-900 dark:hover:text-white transition"
          >
            CV.pdf
          </a>
          <Link
            href="/sitemap.xml"
            className="hover:text-zinc-900 dark:hover:text-white transition"
          >
            sitemap.xml
          </Link>
          <Link
            href="/robots.txt"
            className="hover:text-zinc-900 dark:hover:text-white transition"
          >
            robots.txt
          </Link>
          <Link
            href="/feed.xml"
            className="hover:text-zinc-900 dark:hover:text-white transition"
          >
            feed.xml
          </Link>
          <a
            href={`mailto:${email}`}
            className="hover:text-zinc-900 dark:hover:text-white transition"
          >
            email
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-white transition"
          >
            github
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-white transition"
          >
            linkedin
          </a>
          <span className="text-zinc-400">© 2026 Rahul Tanwar</span>
        </div>

        <Link
          href="/admin"
          className="font-mono text-[10.5px] text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
        >
          Admin CMS ↗
        </Link>
      </div>
      </div>
    </footer>
  );
}
