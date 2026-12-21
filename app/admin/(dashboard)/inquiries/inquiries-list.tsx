"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  LayoutGrid,
  List,
  MessageCircle,
  Plus,
  Settings2,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import {
  promoteWarmLeadToInquiryAction,
  updateInquiryStatusAction,
  deleteInquiryAction,
} from "@/lib/actions/admin";
import {
  DEFAULT_REPLY_TEMPLATES,
  LEAD_SOURCES,
  LEAD_STAGES,
  type LeadSource,
  type LeadStage,
  type ReplyTemplate,
  buildWhatsAppReplyUrl,
  detectLeadSource,
  extractPhoneNumber,
  getLeadSourceLabel,
  interpolateReplyTemplate,
  normalizeLeadStage,
} from "@/lib/leads";
import type { HealthCheckLead } from "@/lib/health-check/store";
import type { ConfiguratorLead } from "@/lib/configurator-leads";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ReplyTemplatesDialog } from "./reply-templates-dialog";

export interface InquiryItem {
  id: string;
  name: string;
  email: string;
  projectType: string | null;
  budget: string | null;
  message: string;
  status: string;
  createdAt: Date | string;
}

export function InquiriesList({
  initialInquiries,
  initialTemplates = DEFAULT_REPLY_TEMPLATES,
  healthLeads = [],
  configuratorLeads = [],
}: {
  initialInquiries: InquiryItem[];
  initialTemplates?: ReplyTemplate[];
  healthLeads?: HealthCheckLead[];
  configuratorLeads?: ConfiguratorLead[];
}) {
  const router = useRouter();
  const [inquiries, setInquiries] = useState<InquiryItem[]>(initialInquiries);
  const [templates, setTemplates] = useState<ReplyTemplate[]>(
    initialTemplates.length > 0 ? initialTemplates : DEFAULT_REPLY_TEMPLATES
  );
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");
  const [sourceFilter, setSourceFilter] = useState<"ALL" | LeadSource>("ALL");
  const [stageFilter, setStageFilter] = useState<"ALL" | LeadStage>("ALL");
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<LeadStage | null>(null);
  const [templatesOpen, setTemplatesOpen] = useState(false);
  const [promotingKey, setPromotingKey] = useState<string | null>(null);

  const sourceFiltered = inquiries.filter((inq) => {
    if (sourceFilter === "ALL") return true;
    return detectLeadSource(inq) === sourceFilter;
  });

  const listFiltered = sourceFiltered.filter((inq) => {
    if (stageFilter === "ALL") return true;
    return normalizeLeadStage(inq.status) === stageFilter;
  });

  async function handleStageChange(id: string, nextStage: LeadStage) {
    const previous = inquiries;
    setInquiries((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextStage } : item
      )
    );

    try {
      await updateInquiryStatusAction(id, nextStage);
      const label =
        LEAD_STAGES.find((stage) => stage.id === nextStage)?.label ?? nextStage;
      toast.success(`Moved to ${label}`);
      router.refresh();
    } catch {
      setInquiries(previous);
      toast.error("Failed to update lead stage");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this inquiry?")) return;

    const previous = inquiries;
    setInquiries((prev) => prev.filter((item) => item.id !== id));

    try {
      await deleteInquiryAction(id);
      toast.success("Inquiry deleted");
      router.refresh();
    } catch {
      setInquiries(previous);
      toast.error("Failed to delete inquiry");
    }
  }

  function handleMarkTalkingIfNew(inq: InquiryItem) {
    if (normalizeLeadStage(inq.status) === "NEW") {
      void handleStageChange(inq.id, "TALKING");
    }
  }

  function openWhatsAppWithTemplate(
    inq: InquiryItem,
    phoneDigits: string,
    template: ReplyTemplate
  ) {
    const text = interpolateReplyTemplate(template.body, {
      name: inq.name,
      service: inq.projectType,
    });
    const url = buildWhatsAppReplyUrl(phoneDigits, text);
    if (!url) return;

    window.open(url, "_blank", "noopener,noreferrer");
    handleMarkTalkingIfNew(inq);
  }

  async function handlePromoteHealthLead(lead: HealthCheckLead) {
    const key = `health:${lead.id}`;
    setPromotingKey(key);
    try {
      const res = await promoteWarmLeadToInquiryAction({
        source: "health_check",
        name: lead.hostname,
        projectType: "Website Health Check",
        message: [
          "Source: Website Health Check",
          `Website: ${lead.url}`,
          `Score: ${lead.score}/100 (${lead.grade})`,
          `Report: /check/${lead.id}`,
        ].join("\n"),
      });
      if (res.success && res.inquiry) {
        setInquiries((prev) => [res.inquiry, ...prev]);
        toast.success(`Added ${lead.hostname} to pipeline`);
        router.refresh();
      }
    } catch {
      toast.error("Failed to add lead to pipeline");
    } finally {
      setPromotingKey(null);
    }
  }

  async function handlePromoteConfiguratorLead(lead: ConfiguratorLead) {
    const key = `config:${lead.id}`;
    setPromotingKey(key);
    const displayName = lead.businessName || `${lead.businessLabel} Plan`;
    try {
      const res = await promoteWarmLeadToInquiryAction({
        source: "configurator",
        name: displayName,
        projectType: "Site Configurator",
        message: [
          "Source: Site Configurator",
          `Business type: ${lead.businessLabel}`,
          `Colour mood: ${lead.colourLabel}`,
          `Features: ${lead.features.length > 0 ? lead.features.join(", ") : "Core website"}`,
        ].join("\n"),
      });
      if (res.success && res.inquiry) {
        setInquiries((prev) => [res.inquiry, ...prev]);
        toast.success(`Added ${displayName} to pipeline`);
        router.refresh();
      }
    } catch {
      toast.error("Failed to add lead to pipeline");
    } finally {
      setPromotingKey(null);
    }
  }

  function renderLeadCard(inq: InquiryItem) {
    const stage = normalizeLeadStage(inq.status);
    const source = detectLeadSource(inq);
    const phoneDigits = extractPhoneNumber(inq.message);
    const defaultTemplate = templates[0] ?? DEFAULT_REPLY_TEMPLATES[0];
    const defaultWaUrl = phoneDigits
      ? buildWhatsAppReplyUrl(
          phoneDigits,
          interpolateReplyTemplate(defaultTemplate.body, {
            name: inq.name,
            service: inq.projectType,
          })
        )
      : "";

    return (
      <article
        key={inq.id}
        draggable={viewMode === "kanban"}
        onDragStart={(e) => {
          setDraggedId(inq.id);
          e.dataTransfer.setData("text/plain", inq.id);
          e.dataTransfer.effectAllowed = "move";
        }}
        onDragEnd={() => {
          setDraggedId(null);
          setDragOverStage(null);
        }}
        className={`p-4 rounded-2xl bento-card space-y-3 transition-opacity motion-reduce:transition-none ${
          viewMode === "kanban" ? "cursor-grab active:cursor-grabbing" : ""
        } ${draggedId === inq.id ? "opacity-50" : ""}`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-foreground truncate">
              {inq.name}
            </h3>
            <p className="text-sm text-muted-foreground truncate">
              {inq.email}
            </p>
            <p className="text-sm text-muted-foreground">
              {new Intl.DateTimeFormat("en-US", {
                dateStyle: "medium",
              }).format(new Date(inq.createdAt))}
            </p>
          </div>

          <select
            value={stage}
            onChange={(e) =>
              handleStageChange(inq.id, e.target.value as LeadStage)
            }
            aria-label={`Pipeline stage for ${inq.name}`}
            className="px-2.5 py-1.5 rounded-lg bg-secondary border border-border text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {LEAD_STAGES.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <span className="px-2.5 py-0.5 rounded-full bg-secondary text-foreground text-sm font-medium">
            {getLeadSourceLabel(source)}
          </span>
          {inq.projectType && (
            <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
              {inq.projectType}
            </span>
          )}
          {inq.budget && (
            <span className="px-2.5 py-0.5 rounded-full bg-secondary text-muted-foreground font-mono text-sm">
              {inq.budget}
            </span>
          )}
        </div>

        <p className="text-sm text-foreground/85 leading-relaxed whitespace-pre-wrap line-clamp-4">
          {inq.message}
        </p>

        <div className="pt-2.5 border-t border-border flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {phoneDigits && defaultWaUrl && (
              <div className="inline-flex items-center">
                <a
                  href={defaultWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleMarkTalkingIfNew(inq)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-l-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Reply on WhatsApp</span>
                </a>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    aria-label={`Choose WhatsApp template for ${inq.name}`}
                    className="inline-flex items-center justify-center px-2 py-1.5 rounded-r-lg bg-primary text-primary-foreground border-l border-primary-foreground/20 hover:opacity-90 transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-60">
                    {templates.map((tpl) => (
                      <DropdownMenuItem
                        key={tpl.id}
                        onClick={() =>
                          openWhatsAppWithTemplate(inq, phoneDigits, tpl)
                        }
                        className="text-sm cursor-pointer"
                      >
                        {tpl.title}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}

            <a
              href={`mailto:${inq.email}?subject=${encodeURIComponent(
                `Re: ${inq.projectType || "Website Inquiry"}`
              )}&body=${encodeURIComponent(
                `\n\n--- Original Message ---\n${inq.message}`
              )}`}
              onClick={() => handleMarkTalkingIfNew(inq)}
              className="text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Email ↗
            </a>
          </div>

          <button
            type="button"
            onClick={() => handleDelete(inq.id)}
            aria-label={`Delete inquiry from ${inq.name}`}
            className="inline-flex items-center gap-1 text-sm text-destructive hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>Delete</span>
          </button>
        </div>
      </article>
    );
  }

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Source Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSourceFilter("ALL")}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              sourceFilter === "ALL"
                ? "bg-primary text-primary-foreground"
                : "bento-card text-foreground"
            }`}
          >
            All Sources ({inquiries.length})
          </button>

          {LEAD_SOURCES.map((src) => {
            const count = inquiries.filter(
              (inq) => detectLeadSource(inq) === src.id
            ).length;
            const active = sourceFilter === src.id;
            return (
              <button
                key={src.id}
                type="button"
                onClick={() => setSourceFilter(src.id)}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bento-card text-foreground"
                }`}
              >
                {src.label} ({count})
              </button>
            );
          })}
        </div>

        {/* View Toggle & Templates */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-border p-1 bg-card">
            <button
              type="button"
              onClick={() => setViewMode("kanban")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                viewMode === "kanban"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              <span>Kanban</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                viewMode === "list"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <List className="w-4 h-4" aria-hidden="true" />
              <span>List</span>
            </button>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => setTemplatesOpen(true)}
            className="text-sm gap-1.5"
          >
            <Settings2 className="w-4 h-4" aria-hidden="true" />
            <span>Reply Templates</span>
          </Button>
        </div>
      </div>

      {/* Kanban Board */}
      {viewMode === "kanban" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 items-start">
          {LEAD_STAGES.map((col) => {
            const colItems = sourceFiltered.filter(
              (inq) => normalizeLeadStage(inq.status) === col.id
            );
            const isDropTarget = dragOverStage === col.id;

            return (
              <section
                key={col.id}
                aria-label={`${col.label} stage`}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = "move";
                  if (dragOverStage !== col.id) {
                    setDragOverStage(col.id);
                  }
                }}
                onDragLeave={() => {
                  if (dragOverStage === col.id) {
                    setDragOverStage(null);
                  }
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  const id = e.dataTransfer.getData("text/plain") || draggedId;
                  setDraggedId(null);
                  setDragOverStage(null);
                  if (id) {
                    const current = inquiries.find((item) => item.id === id);
                    if (current && normalizeLeadStage(current.status) !== col.id) {
                      void handleStageChange(id, col.id);
                    }
                  }
                }}
                className={`rounded-2xl border p-3.5 space-y-3 min-h-[220px] transition-colors motion-reduce:transition-none ${
                  isDropTarget
                    ? "border-primary bg-primary/5"
                    : "border-border bg-secondary/30"
                }`}
              >
                <div className="flex items-center justify-between gap-2 px-1">
                  <h2 className="font-display text-sm font-bold text-foreground">
                    {col.label}
                  </h2>
                  <span className="font-mono text-sm px-2 py-0.5 rounded-full bg-card border border-border text-muted-foreground">
                    {colItems.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {colItems.map((inq) => renderLeadCard(inq))}

                  {colItems.length === 0 && (
                    <p className="py-8 text-center text-sm text-muted-foreground">
                      No leads in {col.label}
                    </p>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="space-y-4">
          {/* Stage Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setStageFilter("ALL")}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                stageFilter === "ALL"
                  ? "bg-primary text-primary-foreground"
                  : "bento-card text-foreground"
              }`}
            >
              All Stages ({sourceFiltered.length})
            </button>

            {LEAD_STAGES.map((st) => {
              const count = sourceFiltered.filter(
                (i) => normalizeLeadStage(i.status) === st.id
              ).length;
              const active = stageFilter === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStageFilter(st.id)}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "bento-card text-foreground"
                  }`}
                >
                  {st.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            {listFiltered.map((inq) => renderLeadCard(inq))}

            {listFiltered.length === 0 && (
              <div className="p-10 text-center text-sm text-muted-foreground rounded-2xl bento-card">
                No inquiries matching the selected filters.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Warm Leads from Site Check & Configurator */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Website Health Checks */}
        <div className="p-5 rounded-2xl bento-card space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-foreground">
                Recent Website Health Checks
              </h2>
              <p className="text-sm text-muted-foreground">
                Visitors who ran a site check on /check.
              </p>
            </div>
            <span className="font-mono text-sm text-muted-foreground">
              {healthLeads.length} recent
            </span>
          </div>

          {healthLeads.length === 0 ? (
            <p className="text-sm text-muted-foreground py-2">
              No website health checks recorded yet.
            </p>
          ) : (
            <div className="divide-y divide-border">
              {healthLeads.map((lead) => (
                <div
                  key={`${lead.id}-${lead.createdAt}`}
                  className="py-3 flex flex-wrap items-center justify-between gap-3 text-sm"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono font-semibold text-primary">
                      {lead.score}/100
                    </span>
                    <Link
                      href={`/check/${lead.id}`}
                      target="_blank"
                      className="font-medium text-foreground hover:text-primary truncate"
                    >
                      {lead.hostname}
                    </Link>
                    <span className="text-muted-foreground">{lead.grade}</span>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={promotingKey === `health:${lead.id}`}
                    onClick={() => handlePromoteHealthLead(lead)}
                    className="text-sm gap-1"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Add to Pipeline</span>
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Configurator Plans */}
        <div className="p-5 rounded-2xl bento-card space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-foreground">
                Recent Site Configurator Plans
              </h2>
              <p className="text-sm text-muted-foreground">
                Visitors who clicked Send plan on WhatsApp from /start.
              </p>
            </div>
            <span className="font-mono text-sm text-muted-foreground">
              {configuratorLeads.length} recent
            </span>
          </div>

          {configuratorLeads.length === 0 ? (
            <p className="text-sm text-muted-foreground py-2">
              No configurator plans recorded yet.
            </p>
          ) : (
            <div className="divide-y divide-border">
              {configuratorLeads.map((lead) => (
                <div
                  key={`${lead.id}-${lead.createdAt}`}
                  className="py-3 flex flex-wrap items-center justify-between gap-3 text-sm"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="font-medium text-foreground truncate">
                      {lead.businessName || lead.businessLabel}
                    </div>
                    <div className="text-sm text-muted-foreground truncate">
                      {lead.businessLabel} · {lead.colourLabel}
                      {lead.features.length > 0
                        ? ` · ${lead.features.join(", ")}`
                        : ""}
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={promotingKey === `config:${lead.id}`}
                    onClick={() => handlePromoteConfiguratorLead(lead)}
                    className="text-sm gap-1"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Add to Pipeline</span>
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ReplyTemplatesDialog
        open={templatesOpen}
        onOpenChange={setTemplatesOpen}
        templates={templates}
        onSaved={setTemplates}
      />
    </div>
  );
}
