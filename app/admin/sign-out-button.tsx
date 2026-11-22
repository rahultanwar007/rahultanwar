"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signOut } from "@/lib/auth-client";
import { LogOut, Loader2 } from "lucide-react";
import { toast } from "sonner";

export function AdminSignOutButton({
  showLabel = false,
}: {
  showLabel?: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSignOut() {
    setLoading(true);
    try {
      await signOut();
      toast.success("Signed out successfully.");
      router.push("/admin/login");
      router.refresh();
    } catch {
      toast.error("Failed to sign out.");
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      disabled={loading}
      title="Sign Out"
      aria-label="Sign Out"
      className={
        showLabel
          ? "w-full py-2 px-3 rounded-xl text-xs font-medium text-rose-500 hover:bg-rose-500/10 flex items-center gap-2 transition disabled:opacity-50"
          : "p-1.5 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-white/5 transition disabled:opacity-50"
      }
    >
      {loading ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <LogOut className="h-3.5 w-3.5" />
      )}
      {showLabel && <span>Sign Out</span>}
    </button>
  );
}
