"use client";

import { useState } from "react";
import { toast } from "sonner";

export function JsonLdInspector({
  type,
  schema,
}: {
  type: "CreativeWork" | "BlogPosting";
  schema: Record<string, unknown>;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-end">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200/70 dark:border-white/10 font-mono text-[11px] text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition"
        >
          {"{ }"} {type}
        </button>
      </div>

      {open && (
        <pre className="p-3.5 rounded-xl bg-zinc-950 text-emerald-400 font-mono text-[11px] border border-white/10 overflow-x-auto fade-slide">
          {JSON.stringify(schema, null, 2)}
        </pre>
      )}
    </div>
  );
}

export function ShareArticleButton({ url }: { url: string }) {
  function handleCopy() {
    navigator.clipboard.writeText(url);
    toast.success("Article URL copied to clipboard");
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
    >
      Share ↗
    </button>
  );
}
