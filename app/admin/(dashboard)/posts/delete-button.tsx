"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deletePostAction } from "@/lib/actions/admin";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

export function DeletePostButton({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (
      !confirm(
        `Are you sure you want to delete "${title}"? This cannot be undone.`
      )
    ) {
      return;
    }

    setLoading(true);
    try {
      await deletePostAction(id);
      toast.success("Article deleted");
      router.refresh();
    } catch {
      toast.error("Failed to delete post");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      aria-label="Delete post"
      className="px-2.5 py-1 rounded-lg text-xs text-rose-500 hover:bg-rose-500/10 transition disabled:opacity-50 inline-flex items-center gap-1"
    >
      {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Delete"}
    </button>
  );
}
