"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Search, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  formatAuditActionLabel,
  type AuditLogEntry,
} from "@/lib/audit-log-shared";

const ENTITY_FILTERS = [
  "All",
  "Auth",
  "Project",
  "Post",
  "Inquiry",
  "Settings",
  "Backup",
  "Media",
  "Subscriber",
  "Content",
] as const;

function formatTimestamp(value: Date | string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  } catch {
    return String(value);
  }
}

export function AuditLogViewer({
  logs,
  migrationPending,
}: {
  logs: AuditLogEntry[];
  migrationPending: boolean;
}) {
  const [entityFilter, setEntityFilter] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return logs.filter((entry) => {
      if (entityFilter !== "All" && entry.entityType !== entityFilter) {
        return false;
      }
      if (!q) return true;
      return (
        entry.action.toLowerCase().includes(q) ||
        formatAuditActionLabel(entry.action).toLowerCase().includes(q) ||
        (entry.summary || "").toLowerCase().includes(q) ||
        (entry.actorEmail || "").toLowerCase().includes(q) ||
        (entry.entityId || "").toLowerCase().includes(q)
      );
    });
  }, [logs, entityFilter, search]);

  return (
    <div className="p-5 sm:p-6 rounded-2xl bento-card space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
          <h2 className="font-display text-base font-bold text-foreground">
            Admin Activity Log
          </h2>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by action, email..."
            aria-label="Filter audit logs"
            className="pl-9 text-sm"
          />
        </div>
      </div>

      {migrationPending ? (
        <div className="p-4 rounded-xl border border-amber-500/40 bg-amber-500/10 flex items-start gap-3 text-sm">
          <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-foreground">
              Audit log table migration pending
            </p>
            <p className="text-muted-foreground">
              Run{" "}
              <code className="font-mono text-foreground">
                pnpm exec prisma migrate deploy
              </code>{" "}
              to create the <code className="font-mono">audit_logs</code> table
              and start recording admin events.
            </p>
          </div>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
        {ENTITY_FILTERS.map((category) => {
          const active = entityFilter === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setEntityFilter(category)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                active
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="divide-y divide-border rounded-xl border border-border overflow-hidden">
        {filtered.map((entry) => (
          <div
            key={entry.id}
            className="p-3.5 bg-background/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm"
          >
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-medium text-sm">
                  {formatAuditActionLabel(entry.action)}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground font-mono text-sm">
                  {entry.entityType}
                </span>
                <span className="text-sm text-muted-foreground">
                  {formatTimestamp(entry.createdAt)}
                </span>
              </div>

              <p className="text-sm font-medium text-foreground">
                {entry.summary || entry.action}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span>Actor: {entry.actorEmail || "system"}</span>
                {entry.ipHash ? (
                  <span className="font-mono">
                    IP: {entry.ipHash.slice(0, 10)}
                  </span>
                ) : null}
                {entry.entityId ? (
                  <span className="font-mono truncate max-w-[200px]">
                    ID: {entry.entityId}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-muted-foreground">
            {migrationPending
              ? "No audit entries yet (migration pending)."
              : "No matching audit entries found."}
          </div>
        ) : null}
      </div>
    </div>
  );
}
