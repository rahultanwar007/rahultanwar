"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updatePostAction } from "@/lib/actions/admin";
import { isPostScheduled } from "@/lib/blog-scheduling";
import { toast } from "sonner";

export function PostQuickToggle({
  id,
  status,
  publishedAt,
  views,
  likes,
}: {
  id: string;
  status: string;
  publishedAt?: Date | null;
  views: number;
  likes: number;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const scheduled = isPostScheduled({ status, publishedAt: publishedAt ?? null });

  async function toggleStatus() {
    if (busy) return;
    setBusy(true);
    const nextStatus = status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    try {
      await updatePostAction(id, { status: nextStatus });
      toast.success(`Article → ${nextStatus}`);
      router.refresh();
    } catch {
      toast.error("Failed to update article status");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex items-center justify-between gap-2 mb-2">
      <button
        type="button"
        onClick={toggleStatus}
        disabled={busy}
        className={`px-2 py-0.5 rounded font-mono text-sm font-bold transition ${
          scheduled
            ? "bg-amber-500/15 text-amber-800 dark:text-amber-200 border border-amber-500/30"
            : status === "PUBLISHED"
              ? "bg-primary/10 text-primary border border-primary/25"
              : "bg-zinc-500/15 text-zinc-500 dark:text-zinc-300 border border-zinc-500/25"
        }`}
      >
        {scheduled ? "SCHEDULED" : status} ↻
      </button>

      <span className="font-mono text-sm text-zinc-400">
        {views.toLocaleString()} views · ♥ {likes}
      </span>
    </div>
  );
}
