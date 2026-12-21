import { z } from "zod";

export const LEAD_STAGES = [
  {
    id: "NEW",
    label: "New",
    description: "Fresh inquiries waiting for first reply",
  },
  {
    id: "TALKING",
    label: "Talking",
    description: "Active conversation on WhatsApp or email",
  },
  {
    id: "PROPOSAL",
    label: "Proposal",
    description: "Scope and timeline shared",
  },
  {
    id: "WON",
    label: "Won",
    description: "Confirmed project",
  },
  {
    id: "LOST",
    label: "Lost",
    description: "Closed or not a fit right now",
  },
] as const;

export const LEAD_STAGE_IDS = [
  "NEW",
  "TALKING",
  "PROPOSAL",
  "WON",
  "LOST",
] as const;

export type LeadStage = (typeof LEAD_STAGE_IDS)[number];

export const LEGACY_INQUIRY_STATUSES = [
  "READ",
  "REPLIED",
  "ARCHIVED",
] as const;

export const ALL_INQUIRY_STATUSES = [
  ...LEAD_STAGE_IDS,
  ...LEGACY_INQUIRY_STATUSES,
] as const;

export type InquiryStatusValue = (typeof ALL_INQUIRY_STATUSES)[number];

export function normalizeLeadStage(status?: string | null): LeadStage {
  const upper = (status ?? "").trim().toUpperCase();
  if (upper === "NEW") return "NEW";
  if (upper === "TALKING" || upper === "READ" || upper === "REPLIED") {
    return "TALKING";
  }
  if (upper === "PROPOSAL") return "PROPOSAL";
  if (upper === "WON") return "WON";
  if (upper === "LOST" || upper === "ARCHIVED") return "LOST";
  return "NEW";
}

export function getLeadStageLabel(status?: string | null): string {
  const stage = normalizeLeadStage(status);
  return LEAD_STAGES.find((s) => s.id === stage)?.label ?? "New";
}

export const LEAD_SOURCES = [
  { id: "form", label: "Contact Form" },
  { id: "health_check", label: "Health Check" },
  { id: "configurator", label: "Configurator" },
] as const;

export type LeadSource = (typeof LEAD_SOURCES)[number]["id"];

export function detectLeadSource(input: {
  projectType?: string | null;
  message?: string | null;
}): LeadSource {
  const projectType = (input.projectType ?? "").toLowerCase();
  const message = (input.message ?? "").toLowerCase();

  if (
    projectType.includes("health check") ||
    message.includes("source: website health check") ||
    message.includes("/check/")
  ) {
    return "health_check";
  }

  if (
    projectType.includes("configurator") ||
    projectType.includes("site planner") ||
    message.includes("source: site configurator")
  ) {
    return "configurator";
  }

  return "form";
}

export function getLeadSourceLabel(source: LeadSource): string {
  return LEAD_SOURCES.find((s) => s.id === source)?.label ?? "Contact Form";
}

export function normalizeWhatsAppDigits(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;

  if (digits.length === 10) {
    return `91${digits}`;
  }

  if (digits.length === 11 && digits.startsWith("0")) {
    return `91${digits.slice(1)}`;
  }

  if (digits.length >= 11 && digits.length <= 15) {
    return digits;
  }

  return null;
}

export function extractPhoneNumber(message: string): string | null {
  if (!message) return null;

  const headerMatch = message.match(
    /(?:^|\n)\s*Phone\/WhatsApp:\s*([^\n\r]+)/i
  );
  if (headerMatch?.[1]) {
    const normalized = normalizeWhatsAppDigits(headerMatch[1]);
    if (normalized) return normalized;
  }

  const candidates = message.match(/(?:\+?\d[\d\s().-]{7,18}\d)/g);
  if (!candidates) return null;

  for (const candidate of candidates) {
    const trimmed = candidate.trim();
    // Skip ISO-style dates like 2026-12-21
    if (/^\d{4}[-/]\d{1,2}[-/]\d{1,2}$/.test(trimmed)) {
      continue;
    }
    const normalized = normalizeWhatsAppDigits(trimmed);
    if (normalized) return normalized;
  }

  return null;
}

export function buildWhatsAppReplyUrl(
  phoneDigits: string,
  text?: string
): string {
  const normalized = normalizeWhatsAppDigits(phoneDigits);
  if (!normalized) return "";

  const trimmed = text?.trim();
  if (trimmed) {
    return `https://wa.me/${normalized}?text=${encodeURIComponent(trimmed)}`;
  }
  return `https://wa.me/${normalized}`;
}

export const replyTemplateSchema = z.object({
  id: z.string().trim().min(1).max(60),
  title: z.string().trim().min(1, "Template title is required").max(80),
  body: z.string().trim().min(1, "Template message is required").max(1000),
});

export const replyTemplatesArraySchema = z.array(replyTemplateSchema).max(20);

export type ReplyTemplate = z.infer<typeof replyTemplateSchema>;

export const DEFAULT_REPLY_TEMPLATES: ReplyTemplate[] = [
  {
    id: "quick-hello",
    title: "Quick intro",
    body: "Hi {{name}}, thanks for reaching out about {{service}}! Are you free for a quick 10-minute chat today or tomorrow?",
  },
  {
    id: "ask-details",
    title: "Ask a few details",
    body: "Hi {{name}}, I saw your note about {{service}}. Could you share your current website link (if you have one) and when you'd like to launch?",
  },
  {
    id: "share-examples",
    title: "Share examples",
    body: "Hi {{name}}, thanks for getting in touch about {{service}}. I'd love to show you a couple of similar sites we built and walk through how yours can work.",
  },
  {
    id: "follow-up",
    title: "Gentle follow-up",
    body: "Hi {{name}}, just checking in on your {{service}} inquiry. Let me know if you'd still like to discuss next steps this week.",
  },
];

export function parseReplyTemplates(raw: unknown): ReplyTemplate[] {
  const parsed = replyTemplatesArraySchema.safeParse(raw);
  if (parsed.success && parsed.data.length > 0) {
    return parsed.data;
  }
  return DEFAULT_REPLY_TEMPLATES;
}

export function interpolateReplyTemplate(
  body: string,
  vars: { name?: string | null; service?: string | null }
): string {
  const safeName = vars.name?.trim() || "there";
  const safeService = vars.service?.trim() || "your website";

  return body
    .replace(/\{\{\s*name\s*\}\}/gi, safeName)
    .replace(/\{\{\s*service\s*\}\}/gi, safeService);
}
