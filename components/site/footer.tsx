"use client";

import { useState } from "react";
import Link from "next/link";
import { subscribeNewsletter } from "@/lib/actions/newsletter";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/site/brand-logo";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import {
  BRAND_NAME,
  BRAND_SOCIALS,
  BRAND_TAGLINE,
  CONTACT_EMAIL,
} from "@/lib/brand";
import { getWhatsAppUrl, isExternalWhatsAppUrl } from "@/lib/whatsapp";
import { PUBLIC_SERVICES } from "@/lib/content/services";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Footer({
  email = CONTACT_EMAIL,
  githubUrl = BRAND_SOCIALS.github,
  linkedinUrl = BRAND_SOCIALS.linkedin,
}: {
  email?: string;
  githubUrl?: string;
  linkedinUrl?: string;
}) {
  const [subEmail, setSubEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);

  const whatsappHref = getWhatsAppUrl(
    "Hi, I'd like to discuss a website for my business."
  );
  const isExternalWhatsApp = isExternalWhatsAppUrl(whatsappHref);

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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-6 md:pt-12 md:pb-8 space-y-6 md:space-y-8">
        {/* Newsletter Banner */}
        <div className="rounded-2xl bento-card p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3.5 md:gap-8">
          <div>
            <div className="font-mono text-sm uppercase tracking-widest text-primary mb-1">
              Newsletter
            </div>
            <div className="font-display text-base font-bold text-foreground">
              Website &amp; Growth Tips
            </div>
            <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">
              Short, plain-English tips to help your website bring in more customers.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 w-full md:max-w-sm shrink-0">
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
              className="flex-1 min-w-0 h-10 px-3.5 py-2 rounded-xl bg-background border-border text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-0"
            />
            <Button
              type="button"
              onClick={handleSubscribe}
              disabled={subscribing}
              className="w-full sm:w-auto shrink-0 h-10 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition disabled:opacity-60"
            >
              {subscribing ? "Saving..." : "Subscribe"}
            </Button>
          </div>
        </div>

        {/* Main Navigation & Brand Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 pt-1">
          {/* Brand & Direct Channels */}
          <div className="md:col-span-5 space-y-3.5">
            <Link
              href="/"
              aria-label={`${BRAND_NAME} — Home`}
              className="inline-flex items-center group"
            >
              <BrandLogo size="md" />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              {BRAND_TAGLINE} — built fast, easy to manage, and ready for Google.
            </p>

            {/* Contact & social links */}
            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2 pt-1">
              {isExternalWhatsApp ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 py-2 sm:py-1.5 rounded-xl bento-card bento-card-interactive text-sm font-medium text-foreground"
                >
                  <MessageCircle className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              ) : (
                <Link
                  href={whatsappHref}
                  className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 py-2 sm:py-1.5 rounded-xl bento-card bento-card-interactive text-sm font-medium text-foreground"
                >
                  <MessageCircle className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </Link>
              )}
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center justify-center sm:justify-start gap-1.5 px-3 py-2 sm:py-1.5 rounded-xl bento-card bento-card-interactive text-sm font-medium text-foreground min-w-0"
              >
                <Mail className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <span className="truncate">{email}</span>
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center justify-center sm:justify-start gap-1 px-3 py-2 sm:py-1.5 rounded-xl bento-card bento-card-interactive text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center sm:justify-start gap-1 px-3 py-2 sm:py-1.5 rounded-xl bento-card bento-card-interactive text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3 space-y-2.5 md:space-y-3 pt-2 md:pt-0 border-t border-border/60 md:border-t-0">
            <div className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
              Explore
            </div>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-2 text-sm">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex py-0.5 text-foreground/80 hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Quick Links */}
          <div className="md:col-span-4 space-y-2.5 md:space-y-3 pt-2 md:pt-0 border-t border-border/60 md:border-t-0">
            <div className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
              Services
            </div>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {PUBLIC_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="inline-flex py-0.5 text-foreground/85 hover:text-primary transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & CTA */}
        <div className="pt-5 border-t border-border flex flex-col items-center text-center sm:flex-row sm:text-left sm:justify-between gap-2.5 text-sm text-muted-foreground">
          <span>© 2026 {BRAND_NAME}. All rights reserved.</span>
          {isExternalWhatsApp ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={whatsappHref}
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}
