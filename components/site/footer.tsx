"use client";

import { useState } from "react";
import Link from "next/link";
import { subscribeNewsletter } from "@/lib/actions/newsletter";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/site/brand-logo";
import { ArrowUpRight, FileDown, Mail } from "lucide-react";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Engineering Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const PACKAGE_LINKS = [
  { label: "AI & Scale Engine", price: "₹24,999" },
  { label: "SEO Growth Pro", price: "₹14,999" },
  { label: "Starter Launch", price: "₹7,999" },
  { label: "Care & Security Plan", price: "₹1,499/mo" },
];

export function Footer({
  email = process.env.NEXT_PUBLIC_EMAIL || "rahul@tnwr.in",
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
    <footer className="border-t border-border bg-secondary/50 dark:bg-card/60 backdrop-blur-xl pb-24 md:pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6 md:pt-12 md:pb-8 space-y-8">
        {/* Newsletter Banner */}
        <div className="rounded-2xl bento-card p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-8">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-primary mb-1">
              Newsletter
            </div>
            <div className="font-display text-sm sm:text-base font-bold text-foreground">
              Engineering &amp; Product Notes
            </div>
            <p className="text-[11px] sm:text-xs text-muted-foreground mt-0.5">
              Practical articles on Next.js, full-stack architecture, and technical SEO. Zero noise.
            </p>
          </div>

          <div className="flex gap-2 w-full md:max-w-sm shrink-0">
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
              className="flex-1 min-w-0 h-10 px-3.5 py-2 rounded-xl bg-background border-border text-xs text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-0"
            />
            <Button
              type="button"
              onClick={handleSubscribe}
              disabled={subscribing}
              className="shrink-0 h-10 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition disabled:opacity-60"
            >
              {subscribing ? "Saving..." : "Subscribe"}
            </Button>
          </div>
        </div>

        {/* Main Navigation & Brand Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 pt-2">
          {/* Brand & Direct Channels */}
          <div className="sm:col-span-2 md:col-span-5 space-y-4">
            <Link
              href="/"
              aria-label="Rahul Tanwar — Home"
              className="inline-flex items-center group"
            >
              <BrandLogo size="md" />
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
              Full-Stack Software Engineer building scalable web platforms,
              custom CMS/CRM systems, and SEO-first websites for businesses.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bento-card bento-card-interactive text-xs font-medium text-foreground"
              >
                <Mail className="h-3.5 w-3.5 text-primary" />
                <span>{email}</span>
              </a>
              <a
                href="/api/resume"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bento-card bento-card-interactive text-xs font-medium text-foreground"
              >
                <FileDown className="h-3.5 w-3.5 text-primary" />
                <span>Resume</span>
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bento-card bento-card-interactive text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bento-card bento-card-interactive text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-[10.5px] uppercase tracking-widest text-muted-foreground">
              Explore
            </div>
            <ul className="space-y-2 text-xs">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-foreground/80 hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Packages Quick Links */}
          <div className="md:col-span-4 space-y-3">
            <div className="font-mono text-[10.5px] uppercase tracking-widest text-muted-foreground">
              Packages
            </div>
            <ul className="space-y-2 text-xs">
              {PACKAGE_LINKS.map((pkg) => (
                <li key={pkg.label}>
                  <Link
                    href={`/contact?type=${encodeURIComponent(pkg.label)}`}
                    className="flex items-center justify-between gap-2 text-foreground/80 hover:text-primary transition-colors group"
                  >
                    <span>{pkg.label}</span>
                    <span className="font-mono text-[11px] text-muted-foreground group-hover:text-primary transition-colors">
                      {pkg.price}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & CTA */}
        <div className="pt-5 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <span>© 2026 Rahul Tanwar · All rights reserved.</span>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            <span>Start a project</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
