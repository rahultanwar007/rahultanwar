"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deletePostAction } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

export function DeletePostButton({ id, title }: { id: string; title: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm(`Are you sure you want to delete "${title}"? This cannot be undone.`)) {
      return;
    }

    setLoading(true);
    try {
      await deletePostAction(id);
      toast.success("Post deleted successfully");
      router.refresh();
    } catch {
      toast.error("Failed to delete post");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button
      variant="ghost"
      size="xs"
      onClick={handleDelete}
      disabled={loading}
      className="text-slate-400 hover:text-rose-600 hover:bg-rose-50"
      aria-label="Delete post"
    >
      {loading ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <Trash2 className="h-3.5 w-3.5" />
      )}
    </Button>
  );
}

