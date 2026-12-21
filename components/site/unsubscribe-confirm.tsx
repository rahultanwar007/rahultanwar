"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";

export function UnsubscribeConfirm({
  token,
  email,
}: {
  token: string;
  email: string;
}) {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "done" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  async function handleConfirm() {
    if (status === "submitting") return;
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/newsletter/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(data.error || "Could not unsubscribe right now.");
        return;
      }
      setStatus("done");
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again.");
    }
  }

  return (
    <div className="space-y-4">
      <div role="status" aria-live="polite" className="space-y-3">
        {status === "done" ? (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-900 dark:text-emerald-200 flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">You are unsubscribed.</p>
              <p className="mt-1 text-muted-foreground">
                <span className="font-mono">{email}</span> will no longer
                receive newsletter updates.
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground leading-relaxed">
            Confirm that you want to stop receiving website &amp; growth guide
            emails at <strong className="text-foreground">{email}</strong>.
          </p>
        )}

        {status === "error" && errorMessage ? (
          <p className="text-sm text-rose-600 dark:text-rose-400">
            {errorMessage}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {status !== "done" ? (
          <button
            type="button"
            onClick={handleConfirm}
            disabled={status === "submitting"}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition disabled:opacity-60"
          >
            {status === "submitting" && (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            )}
            <span>Confirm unsubscribe</span>
          </button>
        ) : null}

        <Link
          href="/blog"
          className="px-4 py-2.5 rounded-xl border border-border text-sm font-medium text-foreground hover:bg-secondary/60 transition"
        >
          Browse guides
        </Link>
      </div>
    </div>
  );
}
