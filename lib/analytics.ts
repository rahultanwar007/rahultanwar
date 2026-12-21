import { z } from "zod";
import { getRedisClient } from "@/lib/redis";
import { hashIp } from "@/lib/request-ip";

export const ANALYTICS_TTL_SECONDS = 90 * 24 * 60 * 60; // 90 days
export const VISITOR_SET_TTL_SECONDS = 25 * 60 * 60; // 25 hours (day-scoped)

export const collectEventSchema = z.object({
  type: z.enum(["pageview", "whatsapp_click"]),
  path: z.string().trim().min(1).max(200),
  referrer: z.string().trim().max(500).optional().default(""),
  device: z.enum(["mobile", "tablet", "desktop"]).optional(),
  context: z.string().trim().max(80).optional().default(""),
});

export type CollectEventInput = z.infer<typeof collectEventSchema>;
export type DeviceClass = "mobile" | "tablet" | "desktop";

type HeaderLike = { get(name: string): string | null };

const BOT_UA_PATTERN =
  /(bot|crawler|spider|slurp|bingpreview|facebookexternalhit|twitterbot|linkedinbot|whatsapp|telegrambot|discordbot|applebot|duckduckbot|yandex|baiduspider|semrush|ahrefs|mj12bot|petalbot|bytespider|gptbot|claudebot|headlesschrome|phantomjs|playwright|puppeteer|lighthouse|pagespeed|curl\/|wget\/|python-requests|axios\/|node-fetch|go-http-client|uptime|pingdom|statuscake)/i;

const IGNORED_PATH_PREFIXES = [
  "/admin",
  "/api",
  "/_next",
  "/theme-effects",
  "/offline",
];

/**
 * Respects Do Not Track (`DNT: 1`) and Global Privacy Control (`Sec-GPC: 1`).
 */
export function isOptedOut(headers: HeaderLike): boolean {
  const dnt = headers.get("dnt")?.trim();
  const gpc = headers.get("sec-gpc")?.trim();
  return dnt === "1" || gpc === "1";
}

/**
 * Detects automated crawlers, preview fetchers, headless browsers, and CLI clients.
 */
export function isBotUserAgent(ua: string | null): boolean {
  if (!ua || !ua.trim()) return true;
  return BOT_UA_PATTERN.test(ua);
}

/**
 * Normalizes a route path: must start with `/`, strips query/hash, collapses
 * repeated slashes, and removes trailing slashes (except `/`).
 */
export function normalizeAnalyticsPath(rawPath: string): string | null {
  const trimmed = rawPath.trim();
  if (!trimmed.startsWith("/")) return null;

  const withoutQuery = trimmed.split(/[?#]/)[0] ?? "";
  const collapsed = withoutQuery.replace(/\/{2,}/g, "/");
  if (!collapsed.startsWith("/")) return null;

  const normalized =
    collapsed.length > 1 && collapsed.endsWith("/")
      ? collapsed.slice(0, -1)
      : collapsed;

  if (normalized.length === 0 || normalized.length > 200) return null;
  return normalized;
}

/**
 * Skips admin, API, internal Next.js, and utility routes.
 */
export function shouldIgnorePath(path: string): boolean {
  return IGNORED_PATH_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`)
  );
}

function stripHostPortAndWww(host: string): string {
  return host
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, "")
    .replace(/^www\./, "");
}

/**
 * Extracts a clean external referrer hostname (`http:` / `https:` only),
 * stripping `www.` and ignoring self-referrals, `localhost`, and `127.0.0.1`.
 */
export function extractReferrerHost(
  referrer: string | undefined,
  siteHost?: string | null
): string | null {
  if (!referrer || !referrer.trim()) return null;

  try {
    const url = new URL(referrer.trim());
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }

    const hostname = stripHostPortAndWww(url.hostname);
    if (
      !hostname ||
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "::1"
    ) {
      return null;
    }

    if (siteHost) {
      const normalizedSiteHost = stripHostPortAndWww(siteHost);
      if (normalizedSiteHost && hostname === normalizedSiteHost) {
        return null;
      }
    }

    return hostname;
  } catch {
    return null;
  }
}

/**
 * Classifies visitor device into `mobile`, `tablet`, or `desktop`.
 */
export function classifyDevice(
  ua: string | null,
  explicit?: string
): DeviceClass {
  if (explicit === "mobile" || explicit === "tablet" || explicit === "desktop") {
    return explicit;
  }

  const value = ua ?? "";
  if (/(ipad|tablet|playbook|silk|(android(?!.*mobi)))/i.test(value)) {
    return "tablet";
  }
  if (
    /(mobi|iphone|ipod|android|blackberry|opera mini|iemobile)/i.test(value)
  ) {
    return "mobile";
  }
  return "desktop";
}

export function formatDateKey(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export function getLastNDaysKeys(days: number, now = new Date()): string[] {
  const keys: string[] = [];
  const base = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );

  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date(base);
    d.setUTCDate(base.getUTCDate() - i);
    keys.push(formatDateKey(d));
  }

  return keys;
}

/**
 * Daily-scoped one-way HMAC of IP + User-Agent so no raw IP/UA is stored
 * and visitor hashes rotate every UTC day.
 */
export function computeDailyVisitorHash(
  ip: string,
  ua: string,
  dateKey: string
): string {
  return hashIp(`${ip}|${ua}`, `analytics:${dateKey}`).slice(0, 32);
}

// ---------------- Storage (Redis + in-memory fallback) ----------------

interface DailyMemoryBucket {
  views: number;
  uniques: number;
  visitors: Set<string>;
  pages: Map<string, number>;
  referrers: Map<string, number>;
  devices: Record<DeviceClass, number>;
  whatsappClicks: number;
  whatsappPages: Map<string, number>;
  whatsappContexts: Map<string, number>;
}

const memoryBuckets = new Map<string, DailyMemoryBucket>();

function getOrCreateMemoryBucket(dateKey: string): DailyMemoryBucket {
  let bucket = memoryBuckets.get(dateKey);
  if (!bucket) {
    bucket = {
      views: 0,
      uniques: 0,
      visitors: new Set<string>(),
      pages: new Map<string, number>(),
      referrers: new Map<string, number>(),
      devices: { mobile: 0, tablet: 0, desktop: 0 },
      whatsappClicks: 0,
      whatsappPages: new Map<string, number>(),
      whatsappContexts: new Map<string, number>(),
    };
    memoryBuckets.set(dateKey, bucket);
  }
  return bucket;
}

export function resetAnalyticsMemoryForTests(): void {
  memoryBuckets.clear();
}

export interface RecordAnalyticsEventInput {
  type: "pageview" | "whatsapp_click";
  path: string;
  dateKey: string;
  visitorHash: string;
  referrerHost: string | null;
  device: DeviceClass;
  context?: string;
}

export async function recordAnalyticsEvent(
  event: RecordAnalyticsEventInput
): Promise<void> {
  const prefix = `stats:${event.dateKey}`;
  const redis = await getRedisClient();

  if (redis) {
    try {
      if (event.type === "pageview") {
        const visitorsKey = `${prefix}:visitors`;
        const added = await redis.sadd(visitorsKey, event.visitorHash);
        const pipeline = redis.pipeline();
        pipeline.expire(visitorsKey, VISITOR_SET_TTL_SECONDS);

        pipeline.incr(`${prefix}:views`);
        pipeline.expire(`${prefix}:views`, ANALYTICS_TTL_SECONDS);

        if (added === 1) {
          pipeline.incr(`${prefix}:uniques`);
          pipeline.expire(`${prefix}:uniques`, ANALYTICS_TTL_SECONDS);
        }

        pipeline.zincrby(`${prefix}:pages`, 1, event.path);
        pipeline.expire(`${prefix}:pages`, ANALYTICS_TTL_SECONDS);

        if (event.referrerHost) {
          pipeline.zincrby(`${prefix}:referrers`, 1, event.referrerHost);
          pipeline.expire(`${prefix}:referrers`, ANALYTICS_TTL_SECONDS);
        }

        pipeline.hincrby(`${prefix}:devices`, event.device, 1);
        pipeline.expire(`${prefix}:devices`, ANALYTICS_TTL_SECONDS);

        await pipeline.exec();
        return;
      }

      const pipeline = redis.pipeline();
      pipeline.incr(`${prefix}:wa_clicks`);
      pipeline.expire(`${prefix}:wa_clicks`, ANALYTICS_TTL_SECONDS);

      pipeline.zincrby(`${prefix}:wa_pages`, 1, event.path);
      pipeline.expire(`${prefix}:wa_pages`, ANALYTICS_TTL_SECONDS);

      if (event.context) {
        pipeline.zincrby(`${prefix}:wa_contexts`, 1, event.context);
        pipeline.expire(`${prefix}:wa_contexts`, ANALYTICS_TTL_SECONDS);
      }

      await pipeline.exec();
      return;
    } catch {
      // Fall through to in-memory fallback
    }
  }

  const bucket = getOrCreateMemoryBucket(event.dateKey);
  if (event.type === "pageview") {
    bucket.views += 1;
    if (!bucket.visitors.has(event.visitorHash)) {
      bucket.visitors.add(event.visitorHash);
      bucket.uniques += 1;
    }
    bucket.pages.set(event.path, (bucket.pages.get(event.path) ?? 0) + 1);
    if (event.referrerHost) {
      bucket.referrers.set(
        event.referrerHost,
        (bucket.referrers.get(event.referrerHost) ?? 0) + 1
      );
    }
    bucket.devices[event.device] += 1;
    return;
  }

  bucket.whatsappClicks += 1;
  bucket.whatsappPages.set(
    event.path,
    (bucket.whatsappPages.get(event.path) ?? 0) + 1
  );
  if (event.context) {
    bucket.whatsappContexts.set(
      event.context,
      (bucket.whatsappContexts.get(event.context) ?? 0) + 1
    );
  }
}

export interface AnalyticsDailyPoint {
  date: string;
  label: string;
  views: number;
  uniques: number;
  whatsappClicks: number;
}

export interface AnalyticsTopPage {
  path: string;
  views: number;
  whatsappClicks: number;
}

export interface AnalyticsTopReferrer {
  host: string;
  views: number;
}

export interface AnalyticsWhatsappPage {
  path: string;
  clicks: number;
}

export interface AnalyticsSummary {
  days: 7 | 30;
  totalViews: number;
  totalUniques: number;
  totalWhatsappClicks: number;
  daily: AnalyticsDailyPoint[];
  topPages: AnalyticsTopPage[];
  topReferrers: AnalyticsTopReferrer[];
  whatsappByPage: AnalyticsWhatsappPage[];
  devices: Record<DeviceClass, number>;
  storageMode: "redis" | "memory";
}

function formatShortDayLabel(dateKey: string): string {
  const [, month, day] = dateKey.split("-");
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const monthIndex = Number(month) - 1;
  const monthLabel = monthNames[monthIndex] ?? month;
  return `${monthLabel} ${Number(day)}`;
}

function parseZrangePairs(raw: unknown): Array<[string, number]> {
  if (!Array.isArray(raw)) return [];
  const pairs: Array<[string, number]> = [];
  for (let i = 0; i < raw.length; i += 2) {
    const member = typeof raw[i] === "string" ? raw[i] : "";
    const score = Number(raw[i + 1] ?? 0);
    if (member && Number.isFinite(score)) {
      pairs.push([member, score]);
    }
  }
  return pairs;
}

export async function getAnalyticsSummary(
  days: 7 | 30,
  now = new Date()
): Promise<AnalyticsSummary> {
  const dateKeys = getLastNDaysKeys(days, now);
  const daily: AnalyticsDailyPoint[] = [];
  const pageViewsMap = new Map<string, number>();
  const referrerMap = new Map<string, number>();
  const waPagesMap = new Map<string, number>();
  const devices: Record<DeviceClass, number> = {
    mobile: 0,
    tablet: 0,
    desktop: 0,
  };

  let totalViews = 0;
  let totalUniques = 0;
  let totalWhatsappClicks = 0;

  const redis = await getRedisClient();

  if (redis) {
    try {
      const pipeline = redis.pipeline();
      for (const dateKey of dateKeys) {
        const prefix = `stats:${dateKey}`;
        pipeline.get(`${prefix}:views`);
        pipeline.get(`${prefix}:uniques`);
        pipeline.get(`${prefix}:wa_clicks`);
        pipeline.zrevrange(`${prefix}:pages`, 0, 29, "WITHSCORES");
        pipeline.zrevrange(`${prefix}:referrers`, 0, 19, "WITHSCORES");
        pipeline.zrevrange(`${prefix}:wa_pages`, 0, 29, "WITHSCORES");
        pipeline.hgetall(`${prefix}:devices`);
      }

      const results = await pipeline.exec();
      if (results) {
        const stride = 7;
        for (let i = 0; i < dateKeys.length; i += 1) {
          const offset = i * stride;
          const dateKey = dateKeys[i];
          const views = Number(results[offset]?.[1] ?? 0) || 0;
          const uniques = Number(results[offset + 1]?.[1] ?? 0) || 0;
          const waClicks = Number(results[offset + 2]?.[1] ?? 0) || 0;

          totalViews += views;
          totalUniques += uniques;
          totalWhatsappClicks += waClicks;

          daily.push({
            date: dateKey,
            label: formatShortDayLabel(dateKey),
            views,
            uniques,
            whatsappClicks: waClicks,
          });

          for (const [page, score] of parseZrangePairs(
            results[offset + 3]?.[1]
          )) {
            pageViewsMap.set(page, (pageViewsMap.get(page) ?? 0) + score);
          }

          for (const [host, score] of parseZrangePairs(
            results[offset + 4]?.[1]
          )) {
            referrerMap.set(host, (referrerMap.get(host) ?? 0) + score);
          }

          for (const [page, score] of parseZrangePairs(
            results[offset + 5]?.[1]
          )) {
            waPagesMap.set(page, (waPagesMap.get(page) ?? 0) + score);
          }

          const deviceHash = results[offset + 6]?.[1];
          if (deviceHash && typeof deviceHash === "object") {
            const record = deviceHash as Record<string, string>;
            devices.mobile += Number(record.mobile ?? 0) || 0;
            devices.tablet += Number(record.tablet ?? 0) || 0;
            devices.desktop += Number(record.desktop ?? 0) || 0;
          }
        }

        return finalizeSummary({
          days,
          totalViews,
          totalUniques,
          totalWhatsappClicks,
          daily,
          pageViewsMap,
          referrerMap,
          waPagesMap,
          devices,
          storageMode: "redis",
        });
      }
    } catch {
      // Fall through to in-memory summary
    }
  }

  for (const dateKey of dateKeys) {
    const bucket = memoryBuckets.get(dateKey);
    const views = bucket?.views ?? 0;
    const uniques = bucket?.uniques ?? 0;
    const waClicks = bucket?.whatsappClicks ?? 0;

    totalViews += views;
    totalUniques += uniques;
    totalWhatsappClicks += waClicks;

    daily.push({
      date: dateKey,
      label: formatShortDayLabel(dateKey),
      views,
      uniques,
      whatsappClicks: waClicks,
    });

    if (bucket) {
      for (const [page, count] of bucket.pages.entries()) {
        pageViewsMap.set(page, (pageViewsMap.get(page) ?? 0) + count);
      }
      for (const [host, count] of bucket.referrers.entries()) {
        referrerMap.set(host, (referrerMap.get(host) ?? 0) + count);
      }
      for (const [page, count] of bucket.whatsappPages.entries()) {
        waPagesMap.set(page, (waPagesMap.get(page) ?? 0) + count);
      }
      devices.mobile += bucket.devices.mobile;
      devices.tablet += bucket.devices.tablet;
      devices.desktop += bucket.devices.desktop;
    }
  }

  return finalizeSummary({
    days,
    totalViews,
    totalUniques,
    totalWhatsappClicks,
    daily,
    pageViewsMap,
    referrerMap,
    waPagesMap,
    devices,
    storageMode: "memory",
  });
}

function finalizeSummary(input: {
  days: 7 | 30;
  totalViews: number;
  totalUniques: number;
  totalWhatsappClicks: number;
  daily: AnalyticsDailyPoint[];
  pageViewsMap: Map<string, number>;
  referrerMap: Map<string, number>;
  waPagesMap: Map<string, number>;
  devices: Record<DeviceClass, number>;
  storageMode: "redis" | "memory";
}): AnalyticsSummary {
  const topPages: AnalyticsTopPage[] = Array.from(
    input.pageViewsMap.entries()
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([path, views]) => ({
      path,
      views,
      whatsappClicks: input.waPagesMap.get(path) ?? 0,
    }));

  const topReferrers: AnalyticsTopReferrer[] = Array.from(
    input.referrerMap.entries()
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([host, views]) => ({ host, views }));

  const whatsappByPage: AnalyticsWhatsappPage[] = Array.from(
    input.waPagesMap.entries()
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([path, clicks]) => ({ path, clicks }));

  return {
    days: input.days,
    totalViews: input.totalViews,
    totalUniques: input.totalUniques,
    totalWhatsappClicks: input.totalWhatsappClicks,
    daily: input.daily,
    topPages,
    topReferrers,
    whatsappByPage,
    devices: input.devices,
    storageMode: input.storageMode,
  };
}
