"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  deleteSubscriberAction,
  toggleSubscriberStatusAction,
} from "@/lib/actions/admin";
import { toast } from "sonner";

interface SubscriberItem {
  id: string;
  email: string;
  subscribed: boolean;
  createdAt: Date;
}

export function SubscribersClient({
  initialSubscribers,
}: {
  initialSubscribers: SubscriberItem[];
}) {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const filtered = initialSubscribers.filter((s) =>
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  async function handleToggleStatus(id: string, current: boolean) {
    try {
      await toggleSubscriberStatusAction(id, !current);
      toast.success(!current ? "Status → Subscribed" : "Status → Unsubscribed");
      router.refresh();
    } catch {
      toast.error("Failed to update status");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this subscriber?")) return;
    try {
      await deleteSubscriberAction(id);
      toast.success("Subscriber deleted");
      router.refresh();
    } catch {
      toast.error("Failed to delete subscriber");
    }
  }

  return (
    <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search subscriber email..."
            aria-label="Search subscriber email"
            className="flex-1 sm:max-w-sm px-3.5 py-2.5 rounded-xl bento-card text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-indigo-500"
          />

          <a
            href="/api/admin/subscribers/export"
            download="subscribers.csv"
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold text-center transition shrink-0"
          >
            Export CSV
          </a>
        </div>

                <div className="divide-y divide-zinc-100 dark:divide-white/[0.06] rounded-2xl bento-card px-4">
                  {filtered.map((sub) => (
                    <div
                      key={sub.id}
                      className="py-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-medium text-zinc-900 dark:text-white truncate">
                          {sub.email}
                        </div>
                        <div className="text-[11px] text-zinc-400">
                          Added{" "}
                          {new Date(sub.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </div>
                      </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleToggleStatus(sub.id, sub.subscribed)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition ${sub.subscribed
                      ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25"
                      : "bg-zinc-500/15 text-zinc-500 dark:text-zinc-400"
                    }`}
                >
                  {sub.subscribed ? "Subscribed" : "Unsubscribed"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(sub.id)}
                  className="px-2 py-1 rounded-lg text-xs text-rose-500 hover:bg-rose-500/10 transition"
                  title="Delete subscriber"
                >
                  ✕
                </button>
              </div>
          </div>
        ))}

          {filtered.length === 0 && (
            <div className="py-10 text-center text-xs text-zinc-400">
              No subscribers found.
            </div>
          )}
        </div>
      </div>
      );
}
