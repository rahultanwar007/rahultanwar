"use server";

import { randomBytes } from "node:crypto";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/request-ip";
import { looksLikeBot, verifyTurnstile } from "@/lib/turnstile";
import {
  normalizeCheckUrl,
  safeCheckPathExists,
  safeFetchHtml,
} from "@/lib/health-check/ssrf";
import {
  buildHealthCheckReport,
  fetchPageSpeedMobile,
} from "@/lib/health-check/analyzer";
import {
  getCachedReportIdByUrl,
  recordHealthCheckLead,
  storeHealthCheckReport,
} from "@/lib/health-check/store";

const checkInputSchema = z.object({
  url: z.string().trim().min(3, "Please enter a website address").max(500),
  turnstileToken: z.string().max(4096).optional(),
  website: z.string().max(200).optional(),
  startedAt: z.number().optional(),
});

export type HealthCheckActionInput = z.infer<typeof checkInputSchema>;

export interface HealthCheckActionResult {
  success: boolean;
  id?: string;
  error?: string;
}

export async function runHealthCheckAction(
  input: HealthCheckActionInput
): Promise<HealthCheckActionResult> {
  const ip = await getClientIp();
  const rl = await rateLimit({
    key: `healthcheck:${ip}`,
    limit: 5,
    windowInSeconds: 3600,
  });
  if (!rl.success) {
    return {
      success: false,
      error: "You've run several checks recently. Please try again in an hour.",
    };
  }

  const parsed = checkInputSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || "Please enter a valid website.",
    };
  }

  const { url, turnstileToken, website, startedAt } = parsed.data;
  if (looksLikeBot({ honeypot: website, startedAt })) {
    return {
      success: false,
      error: "Please wait a moment and try checking your website again.",
    };
  }

  if (!(await verifyTurnstile(turnstileToken, ip))) {
    return {
      success: false,
      error: "Please confirm you're human and try again.",
    };
  }

  const normalized = normalizeCheckUrl(url);
  if (!normalized) {
    return {
      success: false,
      error: "Please enter a valid public website address (e.g. yourbusiness.com).",
    };
  }

  const canonicalUrl = normalized.toString();
  const cachedId = await getCachedReportIdByUrl(canonicalUrl);
  if (cachedId) {
    return { success: true, id: cachedId };
  }

  try {
    const fetched = await safeFetchHtml(canonicalUrl);
    const origin = new URL(fetched.finalUrl).origin;

    const [psi, hasSitemap] = await Promise.all([
      fetchPageSpeedMobile(fetched.finalUrl),
      safeCheckPathExists(origin, "/sitemap.xml").then((ok) =>
        ok ? true : safeCheckPathExists(origin, "/robots.txt")
      ),
    ]);

    const id = randomBytes(6).toString("base64url");
    const report = buildHealthCheckReport({
      id,
      finalUrl: fetched.finalUrl,
      html: fetched.html,
      hasSitemap,
      mobileScore: psi.mobileScore,
      lcpSeconds: psi.lcpSeconds,
    });

    await storeHealthCheckReport(report, canonicalUrl);
    await recordHealthCheckLead(report);

    return { success: true, id };
  } catch (err) {
    return {
      success: false,
      error:
        err instanceof Error && err.message
          ? err.message
          : "We couldn't reach that website right now. Check the address and try again.",
    };
  }
}
