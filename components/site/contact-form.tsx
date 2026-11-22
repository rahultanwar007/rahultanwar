"use client";

import { useState } from "react";
import { submitInquiry, type InquiryInput } from "@/lib/actions/inquiry";
import { toast } from "sonner";
import { Loader2, CheckCircle2 } from "lucide-react";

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
        toast.success("Sent! Added to Admin Inquiries Inbox");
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
                  Thank you for reaching out. Your brief has been synced to the Admin Inquiries Inbox — I respond within 24 hours.
                </p>
        <button
                  type="button"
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
                  className="px-4 py-2 rounded-xl bento-card text-xs font-semibold text-zinc-900 dark:text-white hover:border-indigo-500/40 transition"
                >
                  Send Another Message
              </button>
            </div>
            );
  }

            return (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label
                            htmlFor="name"
                            className="block text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-1"
                          >
                            Your Name *
          </label>
                        <input
                          id="name"
                          type="text"
                          placeholder="Elena Rostova"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          disabled={loading}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-1"
                          >
                            Work Email *
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            placeholder="elena@company.com"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            required
                            disabled={loading}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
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
                                  <button
                                    key={t}
                                    type="button"
                                    disabled={loading}
                                    onClick={() => setFormData({ ...formData, projectType: t })}
                                    className={`px-3 py-1.5 rounded-lg text-[11px] font-medium border transition ${active
                                        ? "bg-indigo-600 border-indigo-500 text-white"
                                        : "bg-zinc-50 dark:bg-obsidian-950 border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:border-indigo-500/40"
                                      }`}
                                  >
                                    {t}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="budget"
                              className="block text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-1"
                            >
                              Estimated Budget
                            </label>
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
                                <label
                                  htmlFor="message"
                                  className="block text-[11px] font-medium text-zinc-700 dark:text-zinc-300 mb-1"
                                >
                                  Project Details *
        </label>
                              <textarea
                                id="message"
                                rows={4}
                                placeholder="Outline your architecture goals, stack, and target timeline..."
                                value={formData.message}
                                onChange={(e) =>
                                  setFormData({ ...formData, message: e.target.value })
                                }
                                required
                                disabled={loading}
                                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500 resize-none"
                              />
                          </div>

                            <button
        type="submit"
                            disabled={loading}
                            className="w-full py-2.5 px-4 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs sm:text-sm font-semibold hover:opacity-95 transition flex items-center justify-center gap-2 disabled:opacity-60"
                          >
                            {loading ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                <span>Sending Project Inquiry...</span>
                              </>
                            ) : (
          <span>Send Project Inquiry →</span>
                            )}
                        </button>
                    </form>
                    );
}
