"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateProjectAction } from "@/lib/actions/admin";
import { toast } from "sonner";

export function ProjectQuickToggles({
  id,
  status,
  featured,
  category,
}: {
  id: string;
  status: string;
  featured: boolean;
  category: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function toggleStatus() {
    if (busy) return;
    setBusy(true);
    const nextStatus = status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    try {
      await updateProjectAction(id, { status: nextStatus });
      toast.success(`Status → ${nextStatus} (Cache invalidated)`);
      router.refresh();
    } catch {
      toast.error("Failed to update status");
    } finally {
      setBusy(false);
    }
  }

  async function toggleFeatured() {
    if (busy) return;
    setBusy(true);
    try {
      await updateProjectAction(id, { featured: !featured });
      toast.success(!featured ? "Pinned to homepage" : "Unpinned from homepage");
      router.refresh();
    } catch {
      toast.error("Failed to toggle featured state");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex items-center justify-between gap-2 mb-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggleStatus}
          disabled={busy}
          className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold transition ${
            status === "PUBLISHED"
              ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25"
              : "bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/25"
          }`}
        >
          {status} ↻
        </button>
        <span className="text-[11px] text-zinc-400">{category}</span>
      </div>

      <button
        type="button"
        onClick={toggleFeatured}
        disabled={busy}
        title="Toggle Featured"
        aria-label={featured ? "Unpin featured project" : "Pin as featured project"}
        className={`text-sm transition ${
          featured ? "text-amber-400" : "text-zinc-500 hover:text-amber-400"
        }`}
      >
        ★
      </button>
    </div>
  );
}
