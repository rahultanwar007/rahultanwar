"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { uploadMediaAction, deleteMediaAction } from "@/lib/actions/admin";
import { toast } from "sonner";
import { Loader2, UploadCloud } from "lucide-react";

export interface MediaItem {
  id: string;
  url: string;
  key: string;
  provider: string;
  mimeType: string;
  size: number;
  width?: number | null;
  height?: number | null;
  alt?: string | null;
  createdAt: Date;
}

export function MediaManager({ initialMedia }: { initialMedia: MediaItem[] }) {
  const router = useRouter();
  const [uploading, setUploading] = useState(false);
  const [alt, setAlt] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fileInput = form.elements.namedItem("file") as HTMLInputElement;

    if (!fileInput.files || fileInput.files.length === 0) {
      toast.error("Please select a file to upload.");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("file", fileInput.files[0]);
    formData.append("alt", alt);

    try {
      await uploadMediaAction(formData);
      toast.success("Asset uploaded via StorageProvider");
      form.reset();
      setAlt("");
      router.refresh();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to upload file";
      toast.error(msg);
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this media asset?")) return;

    try {
      await deleteMediaAction(id);
      toast.success("Asset deleted");
      router.refresh();
    } catch {
      toast.error("Failed to delete media asset");
    }
  }

  function handleCopy(id: string, url: string) {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    toast.success("CDN URL copied");
    setTimeout(() => setCopiedId(null), 2000);
  }

  function formatSize(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  return (
    <div className="space-y-6">
      {/* Upload Form */}
      <div className="p-4 sm:p-5 rounded-2xl bento-card">
        <div className="font-display text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2 mb-3">
          <UploadCloud className="h-4 w-4 text-primary" />
          <span>Upload New Asset</span>
        </div>

        <form
          onSubmit={handleUpload}
          className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
        >
          <div className="sm:col-span-5">
            <label
              htmlFor="file"
              className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
            >
              Choose File
            </label>
            <input
              id="file"
              name="file"
              type="file"
              accept="image/*,application/pdf"
              required
              disabled={uploading}
              className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs cursor-pointer"
            />
          </div>

          <div className="sm:col-span-4">
            <label
              htmlFor="alt"
              className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
            >
              Alt Text / Filename Label
            </label>
            <input
              id="alt"
              placeholder="e.g. architecture-blueprint.webp"
              value={alt}
              onChange={(e) => setAlt(e.target.value)}
              disabled={uploading}
              className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs text-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="sm:col-span-3">
            <button
              type="submit"
              disabled={uploading}
              className="w-full py-2.5 px-4 rounded-xl bg-primary hover:opacity-90 text-primary-foreground text-xs font-semibold transition flex items-center justify-center gap-1.5"
            >
              {uploading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Uploading...</span>
                </>
              ) : (
                <span>+ Upload</span>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Asset Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
        {initialMedia.map((m) => {
          const ext = m.mimeType.includes("pdf")
            ? "PDF"
            : (m.mimeType.split("/")[1] || "FILE").toUpperCase();
          return (
            <div
              key={m.id}
              className="p-3.5 rounded-2xl bento-card flex flex-col justify-between"
            >
              <div>
                <div className="h-20 rounded-xl bg-zinc-950 border border-white/10 flex flex-col items-center justify-center font-mono text-[10px] text-zinc-400 mb-2.5 overflow-hidden">
                  <span className="text-primary font-semibold">{ext}</span>
                  <span className="text-[9px] text-zinc-500 mt-0.5 uppercase">
                    {m.provider}
                  </span>
                </div>
                <div
                  className="text-xs font-semibold text-zinc-900 dark:text-white truncate"
                  title={m.alt || m.key}
                >
                  {m.alt || m.key.split("/").pop()}
                </div>
                <div className="font-mono text-[10px] text-zinc-400 mt-0.5">
                  {formatSize(m.size)}
                </div>
              </div>

              <div className="flex items-center gap-1.5 mt-3 pt-2.5 border-t border-zinc-100 dark:border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => handleCopy(m.id, m.url)}
                  className="flex-1 py-1.5 rounded-lg bg-zinc-100 dark:bg-white/[0.07] text-[11px] font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-white/15 transition"
                >
                  {copiedId === m.id ? "Copied ✓" : "Copy URL"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(m.id)}
                  className="px-2 py-1.5 rounded-lg text-[11px] text-rose-500 hover:bg-rose-500/10 transition"
                  title="Delete media"
                >
                  ✕
                </button>
              </div>
            </div>
          );
        })}

        {initialMedia.length === 0 && (
          <div className="col-span-full p-12 text-center text-xs text-zinc-400 rounded-2xl bento-card">
            No media assets uploaded yet.
          </div>
        )}
      </div>
    </div>
  );
}
