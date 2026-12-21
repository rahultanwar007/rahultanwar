"use client";

import { useState } from "react";
import { sendNewsletterAction } from "@/lib/actions/admin";
import { buildNewsletterPayloadForPost } from "@/lib/newsletter-send";
import { toast } from "sonner";
import { Loader2, Mail, Send } from "lucide-react";

interface PostSummary {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  status: string;
}

export function SendNewsletterCard({
  posts,
  activeCount,
  isResendConfigured,
  siteUrl,
  testEmail,
}: {
  posts: PostSummary[];
  activeCount: number;
  isResendConfigured: boolean;
  siteUrl: string;
  testEmail: string;
}) {
  const [sourceMode, setSourceMode] = useState<"post" | "custom">(
    posts.length > 0 ? "post" : "custom"
  );
  const [selectedPostId, setSelectedPostId] = useState<string>(
    posts[0]?.id || ""
  );

  const initialPost = posts[0];
  const initialPayload = initialPost
    ? buildNewsletterPayloadForPost(initialPost, siteUrl)
    : null;

  const [subject, setSubject] = useState(initialPayload?.subject || "");
  const [headline, setHeadline] = useState(initialPayload?.headline || "");
  const [body, setBody] = useState(initialPayload?.body || "");
  const [ctaLabel, setCtaLabel] = useState(initialPayload?.ctaLabel || "");
  const [ctaUrl, setCtaUrl] = useState(initialPayload?.ctaUrl || "");
  const [sendingMode, setSendingMode] = useState<"test" | "all" | null>(null);

  function handleSelectPost(postId: string) {
    setSelectedPostId(postId);
    const post = posts.find((p) => p.id === postId);
    if (!post) return;
    const payload = buildNewsletterPayloadForPost(post, siteUrl);
    setSubject(payload.subject);
    setHeadline(payload.headline);
    setBody(payload.body);
    setCtaLabel(payload.ctaLabel);
    setCtaUrl(payload.ctaUrl);
  }

  function handleSwitchMode(nextMode: "post" | "custom") {
    setSourceMode(nextMode);
    if (nextMode === "post" && selectedPostId) {
      handleSelectPost(selectedPostId);
    }
  }

  async function handleSend(mode: "test" | "all") {
    if (!isResendConfigured || sendingMode) return;
    if (mode === "all") {
      if (activeCount === 0) {
        toast.error("No active subscribers to send to.");
        return;
      }
      if (
        !confirm(
          `Send this newsletter to ${activeCount} active subscriber${activeCount === 1 ? "" : "s"}?`
        )
      ) {
        return;
      }
    }

    setSendingMode(mode);
    try {
      const res = await sendNewsletterAction({
        subject,
        headline,
        body,
        ctaLabel: ctaLabel || undefined,
        ctaUrl: ctaUrl || undefined,
        mode,
      });

      if (!res.ok) {
        toast.error(res.error);
        return;
      }

      toast.success(
        mode === "test"
          ? `Test email sent to ${testEmail}`
          : `Newsletter sent to ${res.sentCount} subscriber${res.sentCount === 1 ? "" : "s"}`
      );
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to send newsletter.";
      toast.error(msg);
    } finally {
      setSendingMode(null);
    }
  }

  return (
    <section className="p-5 rounded-2xl bento-card space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Send Newsletter</span>
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
            {activeCount} active subscriber{activeCount === 1 ? "" : "s"} ·
            Includes a signed one-click unsubscribe link.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-zinc-200 dark:border-white/10 p-1 bg-zinc-50 dark:bg-obsidian-950 self-start">
          <button
            type="button"
            onClick={() => handleSwitchMode("post")}
            disabled={posts.length === 0}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition disabled:opacity-50 ${
              sourceMode === "post"
                ? "bg-primary text-primary-foreground"
                : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
            }`}
          >
            Pick a blog post
          </button>
          <button
            type="button"
            onClick={() => handleSwitchMode("custom")}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              sourceMode === "custom"
                ? "bg-primary text-primary-foreground"
                : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
            }`}
          >
            Write a message
          </button>
        </div>
      </div>

      {!isResendConfigured ? (
        <div
          role="status"
          className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-sm text-amber-900 dark:text-amber-200"
        >
          Email sending is disabled because{" "}
          <code className="font-mono">RESEND_API_KEY</code> is not set. Add it
          to your environment to send newsletters.
        </div>
      ) : null}

      {sourceMode === "post" && posts.length > 0 ? (
        <div>
          <label
            htmlFor="newsletter-post-select"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1"
          >
            Select article
          </label>
          <select
            id="newsletter-post-select"
            value={selectedPostId}
            onChange={(e) => handleSelectPost(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
          >
            {posts.map((post) => (
              <option key={post.id} value={post.id}>
                {post.title} ({post.status})
              </option>
            ))}
          </select>
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="newsletter-subject"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1"
          >
            Email subject *
          </label>
          <input
            id="newsletter-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="New guide: How to get more local bookings"
            className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label
            htmlFor="newsletter-headline"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1"
          >
            Email headline *
          </label>
          <input
            id="newsletter-headline"
            type="text"
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            placeholder="Headline inside the email"
            className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="newsletter-body"
          className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1"
        >
          Message body *
        </label>
        <textarea
          id="newsletter-body"
          rows={5}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write your update here. Separate paragraphs with a blank line."
          className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="newsletter-cta-label"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1"
          >
            Button label (optional)
          </label>
          <input
            id="newsletter-cta-label"
            type="text"
            value={ctaLabel}
            onChange={(e) => setCtaLabel(e.target.value)}
            placeholder="Read the full guide"
            className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label
            htmlFor="newsletter-cta-url"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1"
          >
            Button URL (optional)
          </label>
          <input
            id="newsletter-cta-url"
            type="url"
            value={ctaUrl}
            onChange={(e) => setCtaUrl(e.target.value)}
            placeholder="https://..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={() => handleSend("test")}
          disabled={!isResendConfigured || sendingMode !== null}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-white/15 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/10 transition disabled:opacity-50"
        >
          {sendingMode === "test" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : null}
          <span>Send test email</span>
        </button>

        <button
          type="button"
          onClick={() => handleSend("all")}
          disabled={
            !isResendConfigured || sendingMode !== null || activeCount === 0
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:opacity-90 text-primary-foreground text-sm font-semibold transition disabled:opacity-50"
        >
          {sendingMode === "all" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="h-4 w-4" aria-hidden="true" />
          )}
          <span>
            Send to {activeCount} subscriber{activeCount === 1 ? "" : "s"}
          </span>
        </button>
      </div>
    </section>
  );
}
