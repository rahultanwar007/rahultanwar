"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteSubscriberAction, toggleSubscriberStatusAction } from "@/lib/actions/admin";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Download, Trash2, Mail, CheckCircle2, XCircle, Search } from "lucide-react";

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
      toast.success(!current ? "Marked as subscribed" : "Marked as unsubscribed");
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
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search subscribers..."
            className="pl-9 text-xs"
          />
        </div>

        <a
          href="/api/admin/subscribers/export"
          download="subscribers.csv"
          className={buttonVariants({
            variant: "outline",
            size: "sm",
            className: "flex items-center space-x-1.5 text-xs font-semibold",
          })}
        >
          <Download className="h-4 w-4" />
          <span>Export CSV</span>
        </a>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 text-xs uppercase font-semibold">
              <tr>
                <th className="py-3.5 px-4 sm:px-6">Subscriber</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Subscribed At</th>
                <th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((sub) => (
                <tr key={sub.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-4 sm:px-6">
                    <div className="flex items-center space-x-2.5">
                      <div className="h-8 w-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
                        <Mail className="h-4 w-4" />
                      </div>
                      <span className="font-medium text-slate-900">{sub.email}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <button
                      onClick={() => handleToggleStatus(sub.id, sub.subscribed)}
                      className="cursor-pointer"
                    >
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          sub.subscribed
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-slate-100 text-slate-600 border-slate-200"
                        }`}
                      >
                        {sub.subscribed ? "Subscribed" : "Unsubscribed"}
                      </Badge>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-xs text-slate-500">
                    {new Date(sub.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-right">
                    <div className="flex items-center justify-end space-x-1">
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => handleToggleStatus(sub.id, sub.subscribed)}
                        className="text-slate-400 hover:text-slate-600"
                        title={sub.subscribed ? "Unsubscribe" : "Re-subscribe"}
                      >
                        {sub.subscribed ? (
                          <XCircle className="h-4 w-4 text-amber-500" />
                        ) : (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => handleDelete(sub.id)}
                        className="text-slate-400 hover:text-rose-600"
                        title="Delete subscriber"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-slate-400">
                    No subscribers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

