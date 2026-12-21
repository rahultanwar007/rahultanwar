"use client";

import { useEffect, useRef, useState } from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import { submitInquiry, type InquiryInput } from "@/lib/actions/inquiry";
import { PUBLIC_SERVICES } from "@/lib/content/services";
import { IconBadge } from "@/components/site/service-icon";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { toast } from "sonner";
import { CheckCircle2, Copy, Loader2, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

const SERVICE_OPTIONS = [
  ...PUBLIC_SERVICES.map((service) => service.title),
  "Other",
] as const;

function resolveInitialService(initialProjectType?: string): string {
  const fallback = PUBLIC_SERVICES[0].title;
  if (!initialProjectType) return fallback;

  const trimmed = initialProjectType.trim().toLowerCase();
  if (!trimmed) return fallback;

  const exactOption = SERVICE_OPTIONS.find(
    (option) => option.toLowerCase() === trimmed
  );
  if (exactOption) return exactOption;

  const bySlug = PUBLIC_SERVICES.find(
    (service) => service.slug.toLowerCase() === trimmed
  );
  if (bySlug) return bySlug.title;

  return fallback;
}

export function CopyEmailCard({ email }: { email: string }) {
  function handleCopy() {
    navigator.clipboard.writeText(email);
    toast.success("Email copied to clipboard");
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="p-4 rounded-2xl bento-card bento-card-interactive text-left transition w-full flex items-center justify-between gap-3"
    >
      <div className="flex items-center gap-3 min-w-0">
        <IconBadge icon={Mail} size="md" />
        <div className="min-w-0">
          <div className="font-mono text-sm uppercase text-muted-foreground">
            Email Us Directly
          </div>
          <div className="text-sm font-semibold text-foreground truncate mt-0.5">
            {email}
          </div>
        </div>
      </div>

      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary shrink-0">
        <Copy className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Copy</span>
      </span>
    </button>
  );
}

export function ContactForm({
  initialProjectType,
}: {
  initialProjectType?: string;
}) {
  const resolvedInitialType = resolveInitialService(initialProjectType);
  const startedAtRef = useRef<number>(0);
  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    tone: "error" | "success";
    text: string;
  } | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const [honeypot, setHoneypot] = useState<string>("");
  const [formData, setFormData] = useState<InquiryInput>({
    name: "",
    email: "",
    phone: "",
    projectType: resolvedInitialType,
    message: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      const msg = "Please fill in all required fields.";
      setStatusMessage({ tone: "error", text: msg });
      toast.error(msg);
      return;
    }

    setStatusMessage(null);
    setLoading(true);
    try {
      const res = await submitInquiry({
        ...formData,
        turnstileToken: turnstileToken || undefined,
        website: honeypot,
        startedAt: startedAtRef.current || undefined,
      });
      if (!res.success) {
        const msg = res.error || "Failed to send message. Please try again.";
        setStatusMessage({ tone: "error", text: msg });
        toast.error(msg);
        setLoading(false);
        return;
      }

      setSubmitted(true);
      setStatusMessage({
        tone: "success",
        text: "Message sent! We will get back to you soon.",
      });
      toast.success("Message sent! We will get back to you soon.");
    } catch {
      const msg = "An unexpected error occurred. Please try again.";
      setStatusMessage({ tone: "error", text: msg });
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-primary/25 bg-primary/10 p-6 sm:p-8 text-center space-y-4"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="font-display text-lg font-bold text-foreground">
          Message Received!
        </h3>
        <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
          Thanks for reaching out — we will reply within 24 hours. Want a faster
          answer right now? Message us directly on WhatsApp.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
          <WhatsAppButton
            message="Hi, I just sent a message through your contact form."
            className="h-auto py-2.5 px-5 rounded-xl"
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              startedAtRef.current = Date.now();
              setTurnstileToken("");
              setHoneypot("");
              setStatusMessage(null);
              setSubmitted(false);
              setFormData({
                name: "",
                email: "",
                phone: "",
                projectType: resolvedInitialType,
                message: "",
              });
            }}
            className="px-4 py-2.5 h-auto rounded-xl bento-card text-sm font-semibold text-foreground hover:border-primary/40 transition"
          >
            Send Another Message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <Label
            htmlFor="name"
            className="block text-sm font-medium text-foreground/85 mb-1.5"
          >
            Your name *
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="Your full name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            disabled={loading}
            className="w-full h-10 px-3.5 py-2.5 rounded-xl bg-background border-border text-sm text-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30"
          />
        </div>

        <div>
          <Label
            htmlFor="contact-email"
            className="block text-sm font-medium text-foreground/85 mb-1.5"
          >
            Email address *
          </Label>
          <Input
            id="contact-email"
            type="email"
            placeholder="you@business.com"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
            disabled={loading}
            className="w-full h-10 px-3.5 py-2.5 rounded-xl bg-background border-border text-sm text-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30"
          />
        </div>
      </div>

      <div>
        <Label
          htmlFor="contact-phone"
          className="block text-sm font-medium text-foreground/85 mb-1.5"
        >
          Phone or WhatsApp (optional)
        </Label>
        <Input
          id="contact-phone"
          type="tel"
          autoComplete="tel"
          placeholder="+91 98765 43210"
          value={formData.phone ?? ""}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          disabled={loading}
          className="w-full h-10 px-3.5 py-2.5 rounded-xl bg-background border-border text-sm text-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30"
        />
      </div>

      <div>
        <span className="block text-sm font-medium text-foreground/85 mb-2">
          Which service are you interested in?
        </span>
        <div className="flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((option) => {
            const active = formData.projectType === option;
            return (
              <Button
                key={option}
                type="button"
                variant="outline"
                size="sm"
                disabled={loading}
                onClick={() =>
                  setFormData({
                    ...formData,
                    projectType: option,
                  })
                }
                className={`h-auto px-3 py-1.5 rounded-lg text-sm font-medium border transition ${
                  active
                    ? "bg-primary border-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                    : "bg-background border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                {option}
              </Button>
            );
          })}
        </div>
      </div>

      <div>
        <Label
          htmlFor="message"
          className="block text-sm font-medium text-foreground/85 mb-1.5"
        >
          How can we help? *
        </Label>
        <Textarea
          id="message"
          rows={4}
          placeholder="Tell us what your business does and what you want customers to do on your website..."
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          required
          disabled={loading}
          className="w-full px-3.5 py-2.5 rounded-xl bg-background border-border text-sm text-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30 resize-none"
        />
      </div>

      {TURNSTILE_SITE_KEY ? (
        <div className="pt-1">
          <Turnstile
            siteKey={TURNSTILE_SITE_KEY}
            onSuccess={(token) => setTurnstileToken(token)}
            onExpire={() => setTurnstileToken("")}
            onError={() => setTurnstileToken("")}
          />
        </div>
      ) : null}

      <div role="status" aria-live="polite" aria-atomic="true">
        {statusMessage?.tone === "error" ? (
          <p className="text-sm font-medium text-destructive">
            {statusMessage.text}
          </p>
        ) : null}
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-10 py-2.5 px-4 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-95 transition flex items-center justify-center gap-2 disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending...</span>
          </>
        ) : (
          <span>Send Message</span>
        )}
      </Button>
    </form>
  );
}
