import { createHash } from "node:crypto";
import { getRedisClient } from "@/lib/redis";
import type { HealthCheckReport } from "@/lib/health-check/analyzer";

const REPORT_TTL_SECONDS = 30 * 24 * 60 * 60; // 30 days
const DEDUPE_TTL_SECONDS = 24 * 60 * 60; // 24 hours
const LEADS_KEY = "healthcheck:leads";

export interface HealthCheckLead {
  id: string;
  hostname: string;
  url: string;
  score: number;
  grade: HealthCheckReport["grade"];
  createdAt: string;
}

const reportFallback = new Map<string, HealthCheckReport>();
const urlFallback = new Map<string, { id: string; expiresAt: number }>();
const leadsFallback: HealthCheckLead[] = [];

function urlHash(normalizedUrl: string): string {
  return createHash("sha256").update(normalizedUrl).digest("hex").slice(0, 32);
}

export async function getCachedReportIdByUrl(
  normalizedUrl: string
): Promise<string | null> {
  const key = `healthcheck:url:${urlHash(normalizedUrl)}`;
  const redis = await getRedisClient();

  if (redis) {
    try {
      const existingId = await redis.get(key);
      if (existingId) return existingId;
    } catch {
      // Fall back to memory
    }
  }

  const mem = urlFallback.get(key);
  if (mem && mem.expiresAt > Date.now()) {
    return mem.id;
  }
  return null;
}

export async function storeHealthCheckReport(
  report: HealthCheckReport,
  normalizedUrl: string
): Promise<void> {
  const reportKey = `healthcheck:report:${report.id}`;
  const dedupeKey = `healthcheck:url:${urlHash(normalizedUrl)}`;
  const serialized = JSON.stringify(report);

  const redis = await getRedisClient();
  if (redis) {
    try {
      await redis.set(reportKey, serialized, "EX", REPORT_TTL_SECONDS);
      await redis.set(dedupeKey, report.id, "EX", DEDUPE_TTL_SECONDS);
      return;
    } catch {
      // Fall back to memory
    }
  }

  reportFallback.set(report.id, report);
  urlFallback.set(dedupeKey, {
    id: report.id,
    expiresAt: Date.now() + DEDUPE_TTL_SECONDS * 1000,
  });
}

export async function getHealthCheckReport(
  id: string
): Promise<HealthCheckReport | null> {
  if (!/^[a-z0-9_-]{6,32}$/i.test(id)) return null;

  const redis = await getRedisClient();
  if (redis) {
    try {
      const raw = await redis.get(`healthcheck:report:${id}`);
      if (raw) {
        return JSON.parse(raw) as HealthCheckReport;
      }
    } catch {
      // Fall back to memory
    }
  }

  return reportFallback.get(id) ?? null;
}

export async function recordHealthCheckLead(
  report: HealthCheckReport
): Promise<void> {
  const lead: HealthCheckLead = {
    id: report.id,
    hostname: report.hostname,
    url: report.url,
    score: report.score,
    grade: report.grade,
    createdAt: report.createdAt,
  };

  const redis = await getRedisClient();
  if (redis) {
    try {
      await redis.lpush(LEADS_KEY, JSON.stringify(lead));
      await redis.ltrim(LEADS_KEY, 0, 199);
      return;
    } catch {
      // Fall back to memory
    }
  }

  leadsFallback.unshift(lead);
  if (leadsFallback.length > 200) leadsFallback.length = 200;
}

export async function getRecentHealthCheckLeads(
  limit = 20
): Promise<HealthCheckLead[]> {
  const redis = await getRedisClient();
  if (redis) {
    try {
      const items = await redis.lrange(LEADS_KEY, 0, Math.max(0, limit - 1));
      return items
        .map((raw) => {
          try {
            return JSON.parse(raw) as HealthCheckLead;
          } catch {
            return null;
          }
        })
        .filter((x): x is HealthCheckLead => x !== null);
    } catch {
      // Fall back to memory
    }
  }

  return leadsFallback.slice(0, limit);
}
