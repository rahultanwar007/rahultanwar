"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updatePostAction } from "@/lib/actions/admin";
import { toast } from "sonner";

export function PostQuickToggle({
  id,
  status,
  views,
  likes,
}: {
  id: string;
  status: string;
  views: number;
  likes: number;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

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
        className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold transition ${
          status === "PUBLISHED"
            ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25"
            : "bg-zinc-500/15 text-zinc-500 dark:text-zinc-300 border border-zinc-500/25"
        }`}
      >
        {status} ↻
      </button>

      <span className="font-mono text-[10.5px] text-zinc-400">
        {views.toLocaleString()} views · ♥ {likes}
      </span>
    </div>
  );
}
