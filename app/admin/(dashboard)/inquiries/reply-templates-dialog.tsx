"use client";

import { useState } from "react";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  DEFAULT_REPLY_TEMPLATES,
  type ReplyTemplate,
} from "@/lib/leads";
import { saveReplyTemplatesAction } from "@/lib/actions/admin";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function ReplyTemplatesDialog({
  open,
  onOpenChange,
  templates,
  onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  templates: ReplyTemplate[];
  onSaved: (next: ReplyTemplate[]) => void;
}) {
  const [drafts, setDrafts] = useState<ReplyTemplate[]>(templates);
  const [saving, setSaving] = useState(false);

  function handleOpenChange(nextOpen: boolean) {
    if (nextOpen) {
      setDrafts(templates);
    }
    onOpenChange(nextOpen);
  }

  function updateDraft(index: number, patch: Partial<ReplyTemplate>) {
    setDrafts((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, ...patch } : item))
    );
  }

  function addDraft() {
    if (drafts.length >= 20) {
      toast.error("Maximum 20 reply templates allowed.");
      return;
    }
    setDrafts((prev) => [
      ...prev,
      {
        id: `template-${Date.now()}`,
        title: "New reply",
        body: "Hi {{name}}, thanks for reaching out about {{service}}!",
      },
    ]);
  }

  function removeDraft(index: number) {
    setDrafts((prev) => prev.filter((_, idx) => idx !== index));
  }

  function resetDefaults() {
    setDrafts(DEFAULT_REPLY_TEMPLATES);
  }

  async function handleSave() {
    const cleaned = drafts
      .map((item) => ({
        id: item.id.trim() || `template-${Date.now()}`,
        title: item.title.trim(),
        body: item.body.trim(),
      }))
      .filter((item) => item.title.length > 0 && item.body.length > 0);

    if (cleaned.length === 0) {
      toast.error("Keep at least one reply template.");
      return;
    }

    setSaving(true);
    try {
      const res = await saveReplyTemplatesAction(cleaned);
      if (res.success) {
        onSaved(res.templates);
        toast.success("Reply templates saved");
        onOpenChange(false);
      }
    } catch {
      toast.error("Failed to save reply templates");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-lg font-bold">
            WhatsApp Reply Templates
          </DialogTitle>
          <DialogDescription className="text-sm">
            Use <code className="font-mono text-primary">{"{{name}}"}</code>{" "}
            and <code className="font-mono text-primary">{"{{service}}"}</code>{" "}
            placeholders. They fill automatically when you reply to a lead.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {drafts.map((tpl, index) => (
            <div
              key={tpl.id}
              className="p-4 rounded-2xl border border-border bg-secondary/40 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <Label
                  htmlFor={`tpl-title-${index}`}
                  className="text-sm font-semibold text-foreground"
                >
                  Template {index + 1}
                </Label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => removeDraft(index)}
                  className="text-sm text-destructive hover:text-destructive gap-1.5"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                  <span>Remove</span>
                </Button>
              </div>

              <Input
                id={`tpl-title-${index}`}
                value={tpl.title}
                maxLength={80}
                onChange={(e) => updateDraft(index, { title: e.target.value })}
                placeholder="Template title"
                className="text-sm"
              />

              <Textarea
                aria-label={`Message body for ${tpl.title || `template ${index + 1}`}`}
                value={tpl.body}
                maxLength={1000}
                rows={3}
                onChange={(e) => updateDraft(index, { body: e.target.value })}
                placeholder="Write your WhatsApp message..."
                className="text-sm resize-y"
              />
            </div>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={addDraft}
              className="text-sm gap-1.5"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add template</span>
            </Button>

            <Button
              type="button"
              variant="ghost"
              onClick={resetDefaults}
              className="text-sm text-muted-foreground gap-1.5"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset defaults</span>
            </Button>
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={saving}
            className="text-sm"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="text-sm"
          >
            {saving ? "Saving..." : "Save templates"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
