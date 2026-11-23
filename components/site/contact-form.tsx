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
  "Startup MVP Sprint",
  "Full-Stack Feature Development",
  "Technical Advisory & Code Audit",
];

const BUDGET_OPTIONS = [
  "$5k – $15k",
  "$15k – $30k",
  "$30k+",
  "$1,000 - $3,000",
];

export function CopyEmailCard({ email }: { email: string }) {
  function handleCopy() {
    navigator.clipboard.writeText(email);
    toast.success("Email copied to clipboard");
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="p-3.5 rounded-2xl bento-card text-left hover:border-indigo-500/40 transition w-full"
    >
      <div className="font-mono text-[9.5px] uppercase text-zinc-400">
        Direct Email
      </div>
      <div className="text-xs sm:text-sm font-semibold text-zinc-900 dark:text-white truncate mt-1">
        {email}
      </div>
    </button>
  );
}

export function ContactForm({
  initialProjectType = "Startup MVP Sprint",
}: {
  initialProjectType?: string;
}) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<InquiryInput>({
    name: "",
    email: "",
    projectType: PRESET_TYPES.includes(initialProjectType)
      ? initialProjectType
      : "Startup MVP Sprint",
    budget: "$15k – $30k",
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
      <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-6 sm:p-8 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-500">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white">
          Message Received!
        </h3>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 max-w-md mx-auto">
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
              projectType: "Startup MVP Sprint",
              budget: "$15k – $30k",
              message: "",
            });
          }}
          className="px-4 py-2 h-auto rounded-xl bento-card text-xs font-semibold text-zinc-900 dark:text-white hover:border-indigo-500/40 transition"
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
            className="block text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-1"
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
            className="w-full h-10 px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border-zinc-200 dark:border-white/10 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus-visible:border-indigo-500 focus-visible:ring-0"
          />
        </div>

        <div>
          <Label
            htmlFor="contact-email"
            className="block text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-1"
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
            className="w-full h-10 px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border-zinc-200 dark:border-white/10 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus-visible:border-indigo-500 focus-visible:ring-0"
          />
        </div>
      </div>

      <div>
        <span className="block text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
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
                onClick={() => setFormData({ ...formData, projectType: t })}
                className={`h-auto px-3 py-1.5 rounded-lg text-[11px] font-medium border transition ${
                  active
                    ? "bg-indigo-600 border-indigo-500 text-white hover:bg-indigo-600 hover:text-white"
                    : "bg-zinc-50 dark:bg-obsidian-950 border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:border-indigo-500/40"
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
          className="block text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-1"
        >
          Estimated Budget
        </Label>
        <select
          id="budget"
          value={formData.budget}
          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
          disabled={loading}
          className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
        >
          {BUDGET_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <Label
          htmlFor="message"
          className="block text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-1"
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
          className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border-zinc-200 dark:border-white/10 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus-visible:border-indigo-500 focus-visible:ring-0 resize-none"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full h-10 py-2.5 px-4 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs sm:text-sm font-semibold hover:opacity-95 transition flex items-center justify-center gap-2 disabled:opacity-60"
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
