"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Turnstile } from "@marsidev/react-turnstile";
import { subscribeNewsletter } from "@/lib/actions/newsletter";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/site/brand-logo";
import { ArrowUpRight, ChevronDown, Mail, MessageCircle } from "lucide-react";
import {
  BRAND_NAME,
  BRAND_SOCIALS,
  BRAND_TAGLINE,
  CONTACT_EMAIL,
} from "@/lib/brand";
import { getWhatsAppUrl, isExternalWhatsAppUrl } from "@/lib/whatsapp";
import { PUBLIC_SERVICES } from "@/lib/content/services";
import { getLocaleFromPathname, localizeHref } from "@/lib/i18n/config";
import { HI_DICTIONARY } from "@/lib/i18n/dictionaries";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Plan your site", href: "/start" },
  { label: "Site Check", href: "/check" },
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
  const startedAtRef = useRef<number>(0);
  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);
  const [subEmail, setSubEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [subStatus, setSubStatus] = useState<{
    tone: "error" | "success";
    text: string;
  } | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const [honeypot, setHoneypot] = useState<string>("");
  const pathname = usePathname() || "/";
  const locale = getLocaleFromPathname(pathname);
  const isHi = locale === "hi";
  const hiServicesMap = new Map<string, string>(
    HI_DICTIONARY.services.items.map((item) => [item.slug, item.title])
  );

  const whatsappHref = getWhatsAppUrl(
    isHi
      ? HI_DICTIONARY.footer.whatsappMessage
      : "Hi, I'd like to discuss a website for my business."
  );
  const isExternalWhatsApp = isExternalWhatsAppUrl(whatsappHref);

  async function handleSubscribe() {
    const trimmed = subEmail.trim();
    if (!trimmed) {
      const msg = isHi
        ? HI_DICTIONARY.footer.newsletterEmptyError
        : "Please enter your email address.";
      setSubStatus({ tone: "error", text: msg });
      toast.error(msg);
      return;
    }

    setSubStatus(null);
    setSubscribing(true);
    try {
      const res = await subscribeNewsletter(trimmed, {
        turnstileToken: turnstileToken || undefined,
        website: honeypot,
        startedAt: startedAtRef.current || undefined,
      });
      if (!res.success) {
        const msg =
          res.error ||
          (isHi ? HI_DICTIONARY.footer.newsletterGenericError : "Could not subscribe.");
        setSubStatus({ tone: "error", text: msg });
        toast.error(msg);
        return;
      }
      setSubEmail("");
      setTurnstileToken("");
      setHoneypot("");
      startedAtRef.current = Date.now();
      const successMsg = isHi
        ? HI_DICTIONARY.footer.newsletterSuccess
        : "Subscribed to the newsletter!";
      setSubStatus({
        tone: "success",
        text: successMsg,
      });
      toast.success(successMsg);
    } catch {
      const msg = isHi
        ? HI_DICTIONARY.footer.newsletterGenericError
        : "Could not subscribe at this time.";
      setSubStatus({ tone: "error", text: msg });
      toast.error(msg);
    } finally {
      setSubscribing(false);
    }
  }

  return (
    <footer className="border-t border-border bg-secondary/50 dark:bg-card/60 backdrop-blur-xl pb-24 md:pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-6 md:pt-12 md:pb-8 space-y-6 md:space-y-8">
        {/* Compact Inline Newsletter Bar */}
        <div className="rounded-2xl bento-card p-3.5 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-8">
          <div className="space-y-0.5">
            <div className="font-mono text-sm uppercase tracking-widest text-terracotta">
              {isHi ? HI_DICTIONARY.footer.newsletterEyebrow : "Newsletter"}
            </div>
            <p className="text-sm text-muted-foreground leading-snug">
              {isHi
                ? HI_DICTIONARY.footer.newsletterPrompt
                : "Occasional plain-English website tips — no spam."}
            </p>
          </div>

          <div className="flex flex-col gap-2 w-full md:max-w-sm shrink-0">
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="newsletter-website">Website</label>
              <input
                id="newsletter-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>
            <div className="flex flex-row items-center gap-2 w-full">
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
                placeholder={
                  isHi
                    ? HI_DICTIONARY.footer.newsletterPlaceholder
                    : "you@domain.com"
                }
                aria-label="Newsletter email address"
                disabled={subscribing}
                className="flex-1 min-w-0 h-10 px-3.5 py-2 rounded-xl bg-background border-border text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30"
              />
              <Button
                type="button"
                onClick={handleSubscribe}
                disabled={subscribing}
                className="shrink-0 h-10 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition disabled:opacity-60"
              >
                {subscribing
                  ? isHi
                    ? HI_DICTIONARY.footer.newsletterSaving
                    : "Saving..."
                  : isHi
                    ? HI_DICTIONARY.footer.newsletterButton
                    : "Subscribe"}
              </Button>
            </div>
            {TURNSTILE_SITE_KEY ? (
              <Turnstile
                siteKey={TURNSTILE_SITE_KEY}
                onSuccess={(token) => setTurnstileToken(token)}
                onExpire={() => setTurnstileToken("")}
                onError={() => setTurnstileToken("")}
              />
            ) : null}
            <div role="status" aria-live="polite" aria-atomic="true">
              {subStatus ? (
                <p
                  className={`text-sm font-medium ${
                    subStatus.tone === "error"
                      ? "text-destructive"
                      : "text-muted-foreground"
                  }`}
                >
                  {subStatus.text}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        {/* Main Navigation & Brand Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 pt-1">
          {/* Brand & Compact Inline Channels */}
          <div className="md:col-span-5 space-y-3">
            <Link
              href={localizeHref("/", locale)}
              aria-label={`${BRAND_NAME} — ${isHi ? HI_DICTIONARY.nav.links["/"] : "Home"}`}
              className="inline-flex items-center group"
            >
              <BrandLogo size="md" />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              {isHi
                ? HI_DICTIONARY.footer.tagline
                : `${BRAND_TAGLINE} — built fast, easy to manage, and ready for Google.`}
            </p>

            {/* Compact inline contact & social links */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {isExternalWhatsApp ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-wa-context="footer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bento-card bento-card-interactive text-sm font-medium text-foreground"
                >
                  <MessageCircle
                    className="h-3.5 w-3.5 text-terracotta shrink-0"
                    aria-hidden="true"
                  />
                  <span>WhatsApp</span>
                </a>
              ) : (
                <Link
                  href={whatsappHref}
                  data-wa-context="footer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bento-card bento-card-interactive text-sm font-medium text-foreground"
                >
                  <MessageCircle
                    className="h-3.5 w-3.5 text-terracotta shrink-0"
                    aria-hidden="true"
                  />
                  <span>WhatsApp</span>
                </Link>
              )}
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bento-card bento-card-interactive text-sm font-medium text-foreground min-w-0 max-w-full"
              >
                <Mail
                  className="h-3.5 w-3.5 text-terracotta shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate">{email}</span>
              </a>
              <div className="inline-flex items-center gap-3 pl-1 text-sm">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-0.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-0.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Site Navigation — Compact 3-col on mobile, 1-col on desktop */}
          <div className="md:col-span-3 space-y-2.5 pt-3 md:pt-0 border-t border-border/60 md:border-t-0">
            <div className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
              {isHi ? HI_DICTIONARY.footer.exploreHeading : "Explore"}
            </div>
            <ul className="grid grid-cols-3 md:grid-cols-1 gap-x-3 gap-y-2 text-sm">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localizeHref(item.href, locale)}
                    className="inline-flex py-0.5 text-foreground/85 hover:text-terracotta transition-colors"
                  >
                    {isHi
                      ? HI_DICTIONARY.nav.links[item.href] ?? item.label
                      : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Quick Links — Collapsible on mobile, open on desktop */}
          <div className="md:col-span-4 space-y-2 pt-3 md:pt-0 border-t border-border/60 md:border-t-0">
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className="md:hidden flex items-center justify-between w-full py-1 text-left"
            >
              <span className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
                {isHi ? HI_DICTIONARY.footer.servicesHeading : "Services"} (
                {PUBLIC_SERVICES.length})
              </span>
              <ChevronDown
                className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            <div className="hidden md:block font-mono text-sm uppercase tracking-widest text-muted-foreground">
              {isHi ? HI_DICTIONARY.footer.servicesHeading : "Services"}
            </div>
            <ul
              className={`${
                servicesOpen ? "grid" : "hidden"
              } md:grid grid-cols-2 md:grid-cols-1 gap-x-3 gap-y-2 text-sm pt-1 md:pt-0`}
            >
              {PUBLIC_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={localizeHref(`/services#${service.slug}`, locale)}
                    className="inline-flex py-0.5 text-foreground/85 hover:text-terracotta transition-colors"
                  >
                    {isHi
                      ? hiServicesMap.get(service.slug) ?? service.title
                      : service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Clean Single-Line Copyright Bar */}
        <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-2 text-sm text-muted-foreground">
          <span>
            {isHi
              ? HI_DICTIONARY.footer.rights
              : `© 2026 ${BRAND_NAME}. All rights reserved.`}
          </span>
          {!isHi && (
            <span>Privacy-friendly analytics · No tracking cookies</span>
          )}
        </div>
      </div>
    </footer>
  );
}
