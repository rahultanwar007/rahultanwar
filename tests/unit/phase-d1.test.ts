import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  DEFAULT_REPLY_TEMPLATES,
  buildWhatsAppReplyUrl,
  detectLeadSource,
  extractPhoneNumber,
  getLeadStageLabel,
  interpolateReplyTemplate,
  normalizeLeadStage,
  parseReplyTemplates,
} from "@/lib/leads";
import {
  getRecentConfiguratorLeads,
  recordConfiguratorLead,
} from "@/lib/configurator-leads";

describe("Phase D1: Leads Pipeline & WhatsApp Replies", () => {
  describe("Lead stages & legacy normalization", () => {
    it("normalizes pipeline and legacy statuses", () => {
      expect(normalizeLeadStage("NEW")).toBe("NEW");
      expect(normalizeLeadStage("TALKING")).toBe("TALKING");
      expect(normalizeLeadStage("READ")).toBe("TALKING");
      expect(normalizeLeadStage("REPLIED")).toBe("TALKING");
      expect(normalizeLeadStage("PROPOSAL")).toBe("PROPOSAL");
      expect(normalizeLeadStage("WON")).toBe("WON");
      expect(normalizeLeadStage("LOST")).toBe("LOST");
      expect(normalizeLeadStage("ARCHIVED")).toBe("LOST");
      expect(normalizeLeadStage("unknown")).toBe("NEW");
    });

    it("returns human-readable stage labels", () => {
      expect(getLeadStageLabel("NEW")).toBe("New");
      expect(getLeadStageLabel("REPLIED")).toBe("Talking");
      expect(getLeadStageLabel("ARCHIVED")).toBe("Lost");
    });
  });

  describe("Lead source detection", () => {
    it("detects form, health_check, and configurator sources", () => {
      expect(
        detectLeadSource({
          projectType: "Business Website",
          message: "Looking for a clean site.",
        })
      ).toBe("form");

      expect(
        detectLeadSource({
          projectType: "Website Health Check",
          message: "Report: /check/abc123",
        })
      ).toBe("health_check");

      expect(
        detectLeadSource({
          projectType: "Site Configurator",
          message: "Source: Site Configurator\nBusiness type: Homestay",
        })
      ).toBe("configurator");
    });
  });

  describe("Phone extraction & WhatsApp reply URL", () => {
    it("extracts Phone/WhatsApp header numbers", () => {
      const msg = "Phone/WhatsApp: +91 98765 43210\n\nNeed a homestay site.";
      expect(extractPhoneNumber(msg)).toBe("919876543210");
    });

    it("normalizes 10-digit Indian numbers and 0-prefixed numbers", () => {
      expect(extractPhoneNumber("Call me on 9876543210 please")).toBe(
        "919876543210"
      );
      expect(extractPhoneNumber("Reach me at 09876543210")).toBe(
        "919876543210"
      );
    });

    it("preserves international numbers and ignores ISO dates", () => {
      expect(extractPhoneNumber("Launch target 2026-12-21, no phone")).toBeNull();
      expect(extractPhoneNumber("WhatsApp +44 7700 900123")).toBe(
        "447700900123"
      );
    });

    it("builds a wa.me URL with prefilled message", () => {
      const url = buildWhatsAppReplyUrl("9876543210", "Hi Rahul!");
      expect(url).toBe("https://wa.me/919876543210?text=Hi%20Rahul!");
      expect(buildWhatsAppReplyUrl("abc")).toBe("");
    });
  });

  describe("Reply templates", () => {
    it("falls back to defaults when stored value is empty or invalid", () => {
      expect(parseReplyTemplates(null)).toEqual(DEFAULT_REPLY_TEMPLATES);
      expect(parseReplyTemplates([])).toEqual(DEFAULT_REPLY_TEMPLATES);
      expect(parseReplyTemplates([{ bad: true }])).toEqual(
        DEFAULT_REPLY_TEMPLATES
      );
    });

    it("interpolates {{name}} and {{service}} placeholders", () => {
      const text = interpolateReplyTemplate(
        "Hi {{name}}, let's chat about {{service}}!",
        { name: "Asha", service: "Homestay Website" }
      );
      expect(text).toBe("Hi Asha, let's chat about Homestay Website!");
    });
  });

  describe("Configurator warm leads store", () => {
    it("records and returns recent configurator plans", async () => {
      const saved = await recordConfiguratorLead({
        businessType: "homestay",
        colourMood: "terracotta",
        features: ["booking", "gallery"],
        businessName: "Cedar Ridge",
      });

      expect(saved.businessLabel).toBe("Homestay");
      expect(saved.colourLabel).toBe("Warm Terracotta");
      expect(saved.features).toContain("Booking");
      expect(saved.businessName).toBe("Cedar Ridge");

      const recent = await getRecentConfiguratorLeads(5);
      expect(recent.some((item) => item.id === saved.id)).toBe(true);
    });
  });

  describe("Static security & typography audits", () => {
    it("ensures inquiries admin files use >= text-sm font sizes", () => {
      const dir = path.join(process.cwd(), "app/admin/(dashboard)/inquiries");
      const files = fs
        .readdirSync(dir)
        .filter((file) => file.endsWith(".tsx"));

      for (const file of files) {
        const content = fs.readFileSync(path.join(dir, file), "utf8");
        expect(content).not.toMatch(/\btext-xs\b/);
        expect(content).not.toMatch(/\btext-\[\d/);
      }
    });

    it("guards new admin actions with requireAdmin()", () => {
      const adminActions = fs.readFileSync(
        path.join(process.cwd(), "lib/actions/admin.ts"),
        "utf8"
      );

      for (const fnName of [
        "promoteWarmLeadToInquiryAction",
        "saveReplyTemplatesAction",
      ]) {
        const idx = adminActions.indexOf(`export async function ${fnName}`);
        expect(idx).toBeGreaterThan(-1);
        const snippet = adminActions.slice(idx, idx + 300);
        expect(snippet).toContain("await requireAdmin()");
      }
    });
  });
});
