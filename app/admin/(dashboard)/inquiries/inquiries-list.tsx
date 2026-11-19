"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateInquiryStatusAction, deleteInquiryAction } from "@/lib/actions/admin";
import { Button, buttonVariants } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Mail, Trash2, Calendar, DollarSign, Briefcase } from "lucide-react";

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

export function InquiriesList({ initialInquiries }: { initialInquiries: InquiryItem[] }) {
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
      toast.success("Status updated");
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
    <div className="space-y-6">
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {["ALL", "NEW", "READ", "REPLIED", "ARCHIVED"].map((s) => {
          const isSelected = filter === s;
          const count =
            s === "ALL"
              ? initialInquiries.length
              : initialInquiries.filter((i) => i.status === s).length;

          return (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                isSelected
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {s} ({count})
            </button>
          );
        })}
      </div>

      {/* Inquiries Cards */}
      <div className="space-y-4">
        {filtered.map((inq) => (
          <div
            key={inq.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-bold text-slate-900 text-base">
                    {inq.name}
                  </h3>
                  <a
                    href={`mailto:${inq.email}`}
                    className="text-xs text-blue-600 hover:underline"
                  >
                    &lt;{inq.email}&gt;
                  </a>
                </div>
                <div className="flex items-center space-x-3 text-xs text-slate-400 mt-1">
                  <span className="flex items-center">
                    <Calendar className="mr-1 h-3 w-3" />
                    {new Intl.DateTimeFormat("en-US", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    }).format(new Date(inq.createdAt))}
                  </span>
                  <span>•</span>
                  <span className="flex items-center">
                    <Briefcase className="mr-1 h-3 w-3" />
                    {inq.projectType}
                  </span>
                  <span>•</span>
                  <span className="flex items-center">
                    <DollarSign className="mr-1 h-3 w-3" />
                    {inq.budget}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Select
                  value={inq.status}
                  onValueChange={(val) => val && handleStatusChange(inq.id, val)}
                >
                  <SelectTrigger className="h-8 text-xs w-32 border-slate-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="NEW">New</SelectItem>
                    <SelectItem value="READ">Read</SelectItem>
                    <SelectItem value="REPLIED">Replied</SelectItem>
                    <SelectItem value="ARCHIVED">Archived</SelectItem>
                  </SelectContent>
                </Select>

                <a
                  href={`mailto:${inq.email}?subject=Re:%20Inquiry%20from%20Rahul%20Tanwar%20Portfolio&body=%0D%0A%0D%0A---%20Original%20Message%20---%0D%0A${encodeURIComponent(inq.message)}`}
                  className={buttonVariants({
                    size: "xs",
                    className: "bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1",
                  })}
                >
                  <Mail className="h-3 w-3" />
                  <span>Reply</span>
                </a>

                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => handleDelete(inq.id)}
                  className="text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
              {inq.message}
            </p>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="py-16 text-center text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl">
            No inquiries matching the selected filter.
          </div>
        )}
      </div>
    </div>
  );
}

