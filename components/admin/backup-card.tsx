"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { DatabaseBackup, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { triggerContentBackupAction } from "@/lib/actions/admin";
import type { BackupRecord } from "@/lib/content-backup";

function formatBackupTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function sumCounts(counts: Record<string, number>): number {
  return Object.values(counts).reduce((acc, n) => acc + (Number(n) || 0), 0);
}

export function BackupCard({
  initialBackups,
  activeProvider,
}: {
  initialBackups: BackupRecord[];
  activeProvider: string;
}) {
  const router = useRouter();
  const [backups, setBackups] = useState<BackupRecord[]>(initialBackups);
  const [busy, setBusy] = useState(false);

  const latest = backups[0] ?? null;

  async function handleBackupNow() {
    setBusy(true);
    try {
      const res = await triggerContentBackupAction();
      if (!res.ok) {
        toast.error(res.error || "Could not create content backup.");
        return;
      }
      setBackups((prev) => [res.record, ...prev].slice(0, 14));
      toast.success(
        `Backup saved (${Math.max(1, Math.round(res.record.sizeBytes / 1024))} KB).`
      );
      router.refresh();
    } catch {
      toast.error("Backup failed. Check storage configuration.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="p-5 sm:p-6 rounded-2xl bento-card space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <DatabaseBackup className="h-5 w-5 text-primary shrink-0" />
            <h2 className="font-display text-base font-bold text-foreground">
              Content Backups
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            {latest
              ? `Last backup: ${formatBackupTime(latest.createdAt)} (${latest.trigger})`
              : "No backups recorded yet."}
          </p>
          <p className="text-sm text-muted-foreground">
            Exports all content tables as JSON to{" "}
            <span className="font-mono text-foreground">{activeProvider}</span>.
            Daily cron keeps the last 14 snapshots.
          </p>
        </div>

        <Button
          type="button"
          onClick={handleBackupNow}
          disabled={busy}
          className="shrink-0 text-sm"
        >
          {busy ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin mr-1.5" />
              Backing up...
            </>
          ) : (
            <>
              <DatabaseBackup className="h-4 w-4 mr-1.5" />
              Back up now
            </>
          )}
        </Button>
      </div>

      {backups.length > 0 ? (
        <div className="pt-3 border-t border-border space-y-2">
          <div className="text-sm font-medium text-foreground">
            Recent snapshots ({backups.length}/14)
          </div>
          <div className="divide-y divide-border rounded-xl border border-border overflow-hidden">
            {backups.slice(0, 5).map((item) => (
              <div
                key={item.id}
                className="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 bg-background/50 text-sm"
              >
                <div className="min-w-0">
                  <div className="font-medium text-foreground truncate">
                    {formatBackupTime(item.createdAt)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {sumCounts(item.tableCounts)} records ·{" "}
                    {Math.max(1, Math.round(item.sizeBytes / 1024))} KB ·{" "}
                    {item.provider}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground font-mono text-sm">
                    {item.trigger}
                  </span>
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-secondary hover:bg-secondary/80 text-sm font-medium text-foreground transition"
                    >
                      <Download className="h-3.5 w-3.5" />
                      JSON
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
