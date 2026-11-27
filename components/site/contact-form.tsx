"use client";

import { useState } from "react";
import { submitInquiry, type InquiryInput } from "@/lib/actions/inquiry";
import { toast } from "sonner";
import { Loader2, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const PRESET_TYPES = [
  "Starter Launch",
  "SEO Growth Pro",
  "AI & Scale Engine",
  "Care & Security Plan",
  "Custom / Consultation",
];

const DEFAULT_BUDGET_OPTIONS = [
  "₹7,999 (Starter Launch)",
  "₹14,999 (SEO Growth Pro)",
  "₹24,999 (AI & Scale Engine)",
  "₹1,499/mo (Care & Security Plan)",
];

function matchBudgetForType(projectType: string, options: string[]): string {
  const matched = options.find((opt) =>
    opt.toLowerCase().includes(projectType.toLowerCase())
  );
  return matched || options[1] || options[0];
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
      className="p-3.5 rounded-2xl bento-card text-left hover:border-primary/40 transition w-full"
    >
      <div className="font-mono text-[9.5px] uppercase text-muted-foreground">
        Direct Email
      </div>
      <div className="text-xs sm:text-sm font-semibold text-foreground truncate mt-1">
        {email}
      </div>
    </button>
  );
}

export function ContactForm({
  initialProjectType = "SEO Growth Pro",
  budgetOptions = DEFAULT_BUDGET_OPTIONS,
}: {
  initialProjectType?: string;
  budgetOptions?: string[];
}) {
  const activeBudgetOptions =
    budgetOptions && budgetOptions.length > 0
      ? budgetOptions
      : DEFAULT_BUDGET_OPTIONS;
  const resolvedInitialType = PRESET_TYPES.includes(initialProjectType)
    ? initialProjectType
    : "SEO Growth Pro";
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<InquiryInput>({
    name: "",
    email: "",
    projectType: resolvedInitialType,
    budget: matchBudgetForType(resolvedInitialType, activeBudgetOptions),
    message: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await submitInquiry(formData);
      if (!res.success) {
        toast.error(res.error || "Failed to send message. Please try again.");
        setLoading(false);
        return;
      }

      setSubmitted(true);
      toast.success("Message sent! I'll get back to you soon.");
    } catch {
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-primary/25 bg-primary/10 p-6 sm:p-8 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="font-display text-lg font-bold text-foreground">
          Message Received!
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
          Thank you for reaching out. I&apos;ll review your message and respond within 24 hours.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setSubmitted(false);
            setFormData({
              name: "",
              email: "",
              projectType: resolvedInitialType,
              budget: matchBudgetForType(resolvedInitialType, activeBudgetOptions),
              message: "",
            });
          }}
          className="px-4 py-2 h-auto rounded-xl bento-card text-xs font-semibold text-foreground hover:border-primary/40 transition"
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <Label
            htmlFor="name"
            className="block text-[11px] font-medium text-foreground/80 mb-1"
          >
            Your Name *
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="Your full name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            disabled={loading}
            className="w-full h-10 px-3.5 py-2.5 rounded-xl bg-background border-border text-xs sm:text-sm text-foreground focus-visible:border-primary focus-visible:ring-0"
          />
        </div>

        <div>
          <Label
            htmlFor="contact-email"
            className="block text-[11px] font-medium text-foreground/80 mb-1"
          >
            Work Email *
          </Label>
          <Input
            id="contact-email"
            type="email"
            placeholder="you@company.com"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
            disabled={loading}
            className="w-full h-10 px-3.5 py-2.5 rounded-xl bg-background border-border text-xs sm:text-sm text-foreground focus-visible:border-primary focus-visible:ring-0"
          />
        </div>
      </div>

      <div>
        <span className="block text-[11px] font-medium text-foreground/80 mb-1.5">
          Engagement Type
        </span>
        <div className="flex flex-wrap gap-1.5">
          {PRESET_TYPES.map((t) => {
            const active = formData.projectType === t;
            return (
              <Button
                key={t}
                type="button"
                variant="outline"
                size="sm"
                disabled={loading}
                onClick={() =>
                  setFormData({
                    ...formData,
                    projectType: t,
                    budget: matchBudgetForType(t, activeBudgetOptions),
                  })
                }
                className={`h-auto px-3 py-1.5 rounded-lg text-[11px] font-medium border transition ${
                  active
                    ? "bg-primary border-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                    : "bg-background border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
                }`}
              >
                {t}
              </Button>
            );
          })}
        </div>
      </div>

      <div>
        <Label
          htmlFor="budget"
          className="block text-[11px] font-medium text-foreground/80 mb-1"
        >
          Estimated Budget
        </Label>
        <select
          id="budget"
          value={formData.budget}
          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
          disabled={loading}
          className="w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-xs sm:text-sm text-foreground focus:outline-none focus:border-primary"
        >
          {activeBudgetOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <Label
          htmlFor="message"
          className="block text-[11px] font-medium text-foreground/80 mb-1"
        >
          Project Details *
        </Label>
        <Textarea
          id="message"
          rows={4}
          placeholder="Outline your project goals, stack, and target timeline..."
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          required
          disabled={loading}
          className="w-full px-3.5 py-2.5 rounded-xl bg-background border-border text-xs sm:text-sm text-foreground focus-visible:border-primary focus-visible:ring-0 resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-10 py-2.5 px-4 rounded-xl bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:opacity-95 transition flex items-center justify-center gap-2 disabled:opacity-60"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending Project Inquiry...</span>
          </>
        ) : (
          <span>Send Project Inquiry →</span>
        )}
      </Button>
    </form>
  );
}
