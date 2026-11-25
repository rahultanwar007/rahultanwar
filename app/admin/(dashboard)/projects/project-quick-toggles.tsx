"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  updateProjectAction,
  captureProjectScreenshotsAction,
} from "@/lib/actions/admin";
import { toast } from "sonner";
import { RefreshCw, Loader2 } from "lucide-react";

export function ProjectQuickToggles({
  id,
  status,
  featured,
  category,
  liveUrl,
}: {
  id: string;
  status: string;
  featured: boolean;
  category: string;
  liveUrl?: string | null;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [capturing, setCapturing] = useState(false);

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

  async function handleCaptureScreenshots() {
    if (capturing || !liveUrl) return;
    setCapturing(true);
    try {
      await captureProjectScreenshotsAction(id);
      toast.success("Desktop & mobile screenshots refreshed & cached!");
      router.refresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to capture screenshots";
      toast.error(msg);
    } finally {
      setCapturing(false);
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
              ? "bg-primary/10 text-primary border border-primary/25"
              : "bg-muted text-muted-foreground border border-border"
          }`}
        >
          {status} ↻
        </button>
        <span className="text-[11px] text-zinc-400">{category}</span>
      </div>

      <div className="flex items-center gap-2">
        {liveUrl && (
          <button
            type="button"
            onClick={handleCaptureScreenshots}
            disabled={capturing}
            title="Capture fresh desktop & mobile screenshots to Cloudinary"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-secondary hover:bg-muted border border-border text-[10px] font-medium text-foreground transition disabled:opacity-50"
          >
            {capturing ? (
              <Loader2 className="w-3 h-3 animate-spin text-primary" />
            ) : (
              <RefreshCw className="w-3 h-3 text-primary" />
            )}
            <span>{capturing ? "Capturing..." : "Refresh Captures"}</span>
          </button>
        )}

        <button
          type="button"
          onClick={toggleFeatured}
          disabled={busy}
          title="Toggle Featured"
          aria-label={featured ? "Unpin featured project" : "Pin as featured project"}
          className={`text-sm transition ${
            featured ? "text-primary" : "text-zinc-500 hover:text-primary"
          }`}
        >
          ★
        </button>
      </div>
    </div>
  );
}
