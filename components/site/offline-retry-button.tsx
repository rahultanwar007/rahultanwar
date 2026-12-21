"use client";

import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function OfflineRetryButton({ label = "Try again" }: { label?: string }) {
  return (
    <Button
      type="button"
      onClick={() => window.location.reload()}
      className="h-11 px-5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold gap-2"
    >
      <RefreshCw className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
    </Button>
  );
}
