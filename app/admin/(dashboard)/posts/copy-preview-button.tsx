"use client";

import { useState } from "react";
import { createPostPreviewLinkAction } from "@/lib/actions/admin";
import { toast } from "sonner";
import { Link2, Loader2 } from "lucide-react";

export function CopyPreviewButton({
  postId,
  label = "Copy preview link",
}: {
  postId: string;
  label?: string;
}) {
  const [busy, setBusy] = useState(false);

  async function handleCopy() {
    if (busy) return;
    setBusy(true);
    try {
      const res = await createPostPreviewLinkAction(postId);
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(res.url);
      }
      toast.success(`Preview link copied (valid for ${res.expiresInDays} days)`);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to create preview link";
      toast.error(msg);
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={busy}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-800 dark:text-amber-200 border border-amber-500/30 text-sm font-medium hover:bg-amber-500/25 transition disabled:opacity-60"
    >
      {busy ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
      ) : (
        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span>{label}</span>
    </button>
  );
}
