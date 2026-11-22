"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  updateInquiryStatusAction,
  deleteInquiryAction,
} from "@/lib/actions/admin";
import { toast } from "sonner";

export interface InquiryItem {
  id: string;
  name: string;
  email: string;
  projectType: string | null;
  budget: string | null;
  message: string;
  status: string;
  createdAt: Date;
}

export function InquiriesList({
  initialInquiries,
}: {
  initialInquiries: InquiryItem[];
}) {
  const router = useRouter();
  const [filter, setFilter] = useState("ALL");

  const filtered = initialInquiries.filter((inq) => {
    if (filter === "ALL") return true;
    return inq.status === filter;
  });

  async function handleStatusChange(id: string, newStatus: string) {
    try {
      await updateInquiryStatusAction(
        id,
        newStatus as "NEW" | "READ" | "REPLIED" | "ARCHIVED"
      );
      toast.success(`Status → ${newStatus}`);
      router.refresh();
    } catch {
      toast.error("Failed to update status");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this inquiry?")) return;

    try {
      await deleteInquiryAction(id);
      toast.success("Inquiry deleted");
      router.refresh();
    } catch {
      toast.error("Failed to delete inquiry");
    }
  }

  return (
    <div className="space-y-4">
      {/* Status Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {["ALL", "NEW", "READ", "REPLIED", "ARCHIVED"].map((st) => {
          const count =
            st === "ALL"
              ? initialInquiries.length
              : initialInquiries.filter((i) => i.status === st).length;
          const active = filter === st;
          return (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-medium transition ${active
                ? "bg-indigo-600 text-white"
                : "bento-card text-zinc-600 dark:text-zinc-300"
                }`}
            >
              {st} ({count})
            </button>
          );
        })}
      </div>

      {/* Inquiry Cards */}
      <div className="space-y-3">
        {filtered.map((inq) => (
          <div key={inq.id} className="p-4 sm:p-5 rounded-2xl bento-card">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <div className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white">
                  {inq.name}
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {inq.email} ·{" "}
                  {new Intl.DateTimeFormat("en-US", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(new Date(inq.createdAt))}
                </div>
              </div>

              <select
                value={inq.status}
                onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                aria-label={`Status for ${inq.name}`}
                className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 font-mono text-[10.5px] text-zinc-900 dark:text-zinc-100"
              >
                {["NEW", "READ", "REPLIED", "ARCHIVED"].map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-2.5">
              {inq.projectType && (
                <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 text-[10.5px] font-medium">
                  {inq.projectType}
                </span>
              )}
              {inq.budget && (
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 font-mono text-[10.5px]">
                  {inq.budget}
                </span>
              )}
            </div>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap mb-3.5">
              {inq.message}
            </p>

            <div className="flex items-center justify-between pt-2.5 border-t border-zinc-100 dark:border-white/[0.06]">
              <a
                href={`mailto:${inq.email}?subject=Re:%20Inquiry%20from%20Rahul%20Tanwar%20Portfolio&body=%0D%0A%0D%0A---%20Original%20Message%20---%0D%0A${encodeURIComponent(
                  inq.message
                )}`}
                onClick={() => handleStatusChange(inq.id, "REPLIED")}
                className="text-xs font-semibold text-indigo-500 dark:text-indigo-400 hover:underline"
              >
                Reply via Email ↗
              </a>

              <button
                type="button"
                onClick={() => handleDelete(inq.id)}
                className="text-xs text-rose-500 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="p-12 text-center text-xs text-zinc-400 rounded-2xl bento-card">
            No inquiries matching the selected filter.
          </div>
        )}
      </div>
    </div>
  );
}
