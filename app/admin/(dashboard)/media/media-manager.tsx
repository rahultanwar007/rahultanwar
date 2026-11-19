"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { uploadMediaAction, deleteMediaAction } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { UploadCloud, Trash2, Copy, Check, Loader2, Image as ImageIcon } from "lucide-react";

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
      toast.success("Media uploaded successfully");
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
      toast.success("Media deleted successfully");
      router.refresh();
    } catch {
      toast.error("Failed to delete media asset");
    }
  }

  function handleCopy(id: string, url: string) {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    toast.success("URL copied to clipboard");
    setTimeout(() => setCopiedId(null), 2000);
  }

  function formatSize(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  return (
    <div className="space-y-8">
      {/* Upload Box */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <UploadCloud className="h-4 w-4 text-blue-600" />
            <span>Upload New Asset</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleUpload} className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
            <div className="sm:col-span-5 space-y-1.5">
              <Label htmlFor="file">Choose File</Label>
              <Input
                id="file"
                name="file"
                type="file"
                accept="image/*,application/pdf"
                required
                disabled={uploading}
                className="cursor-pointer"
              />
            </div>

            <div className="sm:col-span-4 space-y-1.5">
              <Label htmlFor="alt">Alt Text / Description</Label>
              <Input
                id="alt"
                placeholder="e.g. Dashboard preview screenshot"
                value={alt}
                onChange={(e) => setAlt(e.target.value)}
                disabled={uploading}
              />
            </div>

            <div className="sm:col-span-3">
              <Button
                type="submit"
                disabled={uploading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium"
              >
                {uploading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <UploadCloud className="mr-2 h-4 w-4" />
                    Upload
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Asset Grid */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          Media Assets ({initialMedia.length})
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {initialMedia.map((m) => (
            <div
              key={m.id}
              className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm flex flex-col justify-between"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video bg-slate-100 flex items-center justify-center overflow-hidden border-b border-slate-100">
                {m.mimeType.startsWith("image/") ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={m.url}
                    alt={m.alt || "Uploaded media"}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-slate-400">
                    <ImageIcon className="h-8 w-8 mb-1" />
                    <span className="text-xs uppercase">{m.mimeType.split("/")[1] || "FILE"}</span>
                  </div>
                )}
                <Badge
                  variant="outline"
                  className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-[10px] uppercase font-semibold text-slate-700 border-slate-200"
                >
                  {m.provider}
                </Badge>
              </div>

              {/* Details */}
              <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-slate-900 truncate" title={m.alt || m.key}>
                    {m.alt || m.key.split("/").pop()}
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center justify-between">
                    <span>{formatSize(m.size)}</span>
                    {m.width && m.height && (
                      <span>
                        {m.width}×{m.height}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleCopy(m.id, m.url)}
                    className="text-xs text-slate-600 hover:text-slate-900"
                  >
                    {copiedId === m.id ? (
                      <>
                        <Check className="mr-1 h-3.5 w-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="mr-1 h-3.5 w-3.5" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </Button>

                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleDelete(m.id)}
                    className="text-slate-400 hover:text-rose-600"
                    title="Delete media"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {initialMedia.length === 0 && (
            <div className="col-span-full py-16 text-center text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl">
              No media assets uploaded yet. Use the form above to upload images or PDFs.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

