import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import {
  classifyDevice,
  computeDailyVisitorHash,
  extractReferrerHost,
  formatDateKey,
  getAnalyticsSummary,
  isBotUserAgent,
  isOptedOut,
  normalizeAnalyticsPath,
  recordAnalyticsEvent,
  resetAnalyticsMemoryForTests,
  shouldIgnorePath,
} from "@/lib/analytics";
import { POST as collectPost } from "@/app/api/collect/route";

describe("Phase D2: Built-in Privacy-Friendly Analytics", () => {
  beforeEach(() => {
    resetAnalyticsMemoryForTests();
  });

  it("respects DNT and Sec-GPC headers", () => {
    expect(isOptedOut(new Headers({ dnt: "1" }))).toBe(true);
    expect(isOptedOut(new Headers({ "sec-gpc": "1" }))).toBe(true);
    expect(isOptedOut(new Headers({ dnt: "0" }))).toBe(false);
    expect(isOptedOut(new Headers())).toBe(false);
  });

  it("filters bots, crawlers, headless browsers, and empty user agents", () => {
    expect(isBotUserAgent(null)).toBe(true);
    expect(isBotUserAgent("")).toBe(true);
    expect(isBotUserAgent("Mozilla/5.0 (compatible; Googlebot/2.1)")).toBe(
      true
    );
    expect(isBotUserAgent("HeadlessChrome/125.0.0.0")).toBe(true);
    expect(isBotUserAgent("curl/8.5.0")).toBe(true);
    expect(
      isBotUserAgent(
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36"
      )
    ).toBe(false);
  });

  it("normalizes paths and ignores admin/api/internal routes", () => {
    expect(normalizeAnalyticsPath("/")).toBe("/");
    expect(normalizeAnalyticsPath("/projects/homestay/?ref=ig#top")).toBe(
      "/projects/homestay"
    );
    expect(normalizeAnalyticsPath("//hi///services/")).toBe("/hi/services");
    expect(normalizeAnalyticsPath("projects")).toBeNull();

    expect(shouldIgnorePath("/admin")).toBe(true);
    expect(shouldIgnorePath("/admin/inquiries")).toBe(true);
    expect(shouldIgnorePath("/api/collect")).toBe(true);
    expect(shouldIgnorePath("/_next/static/chunk.js")).toBe(true);
    expect(shouldIgnorePath("/theme-effects")).toBe(true);
    expect(shouldIgnorePath("/offline")).toBe(true);
    expect(shouldIgnorePath("/projects")).toBe(false);
  });

  it("extracts external referrer hosts and ignores self/localhost/invalid URLs", () => {
    expect(
      extractReferrerHost("https://www.google.com/search?q=website", "clickgrow.in")
    ).toBe("google.com");
    expect(
      extractReferrerHost("https://clickgrow.in/services", "www.clickgrow.in")
    ).toBeNull();
    expect(extractReferrerHost("http://localhost:3000/start")).toBeNull();
    expect(extractReferrerHost("javascript:alert(1)")).toBeNull();
    expect(extractReferrerHost("")).toBeNull();
  });

  it("classifies mobile, tablet, and desktop devices", () => {
    expect(
      classifyDevice(
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile/15E148"
      )
    ).toBe("mobile");
    expect(
      classifyDevice("Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)")
    ).toBe("tablet");
    expect(
      classifyDevice(
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36"
      )
    ).toBe("desktop");
    expect(classifyDevice("anything", "mobile")).toBe("mobile");
  });

  it("hashes daily visitor IDs deterministically per UTC day without leaking raw IP/UA", () => {
    const h1 = computeDailyVisitorHash("203.0.113.9", "Mozilla/5.0", "2026-12-21");
    const h2 = computeDailyVisitorHash("203.0.113.9", "Mozilla/5.0", "2026-12-21");
    const hNextDay = computeDailyVisitorHash(
      "203.0.113.9",
      "Mozilla/5.0",
      "2026-12-22"
    );

    expect(h1).toHaveLength(32);
    expect(h1).toBe(h2);
    expect(h1).not.toBe(hNextDay);
    expect(h1).not.toContain("203.0.113.9");
  });

  it("records pageviews and WhatsApp clicks and aggregates 7d/30d summaries", async () => {
    const today = new Date();
    const dateKey = formatDateKey(today);

    await recordAnalyticsEvent({
      type: "pageview",
      path: "/",
      dateKey,
      visitorHash: "visitor-a",
      referrerHost: "google.com",
      device: "mobile",
    });
    await recordAnalyticsEvent({
      type: "pageview",
      path: "/services",
      dateKey,
      visitorHash: "visitor-a",
      referrerHost: null,
      device: "mobile",
    });
    await recordAnalyticsEvent({
      type: "pageview",
      path: "/",
      dateKey,
      visitorHash: "visitor-b",
      referrerHost: "instagram.com",
      device: "desktop",
    });
    await recordAnalyticsEvent({
      type: "whatsapp_click",
      path: "/services",
      dateKey,
      visitorHash: "visitor-a",
      referrerHost: null,
      device: "mobile",
      context: "floating_bar",
    });

    const summary = await getAnalyticsSummary(7, today);
    expect(summary.days).toBe(7);
    expect(summary.daily).toHaveLength(7);
    expect(summary.totalViews).toBeGreaterThanOrEqual(3);
    expect(summary.totalUniques).toBeGreaterThanOrEqual(2);
    expect(summary.totalWhatsappClicks).toBeGreaterThanOrEqual(1);
    expect(summary.topPages.some((p) => p.path === "/")).toBe(true);
    expect(summary.topReferrers.some((r) => r.host === "google.com")).toBe(true);
    expect(
      summary.whatsappByPage.some((w) => w.path === "/services" && w.clicks >= 1)
    ).toBe(true);
  });

  it("POST /api/collect skips DNT/bots/admin, validates input, and sets no cookies", async () => {
    const baseUa =
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36";

    // 1. DNT opted out -> 204
    const dntRes = await collectPost(
      new NextRequest("http://localhost/api/collect", {
        method: "POST",
        headers: {
          "user-agent": baseUa,
          dnt: "1",
          "x-real-ip": `198.51.100.${Math.floor(Math.random() * 200) + 1}`,
        },
        body: JSON.stringify({ type: "pageview", path: "/" }),
      })
    );
    expect(dntRes.status).toBe(204);
    expect(dntRes.headers.get("set-cookie")).toBeNull();

    // 2. Bot UA -> 204
    const botRes = await collectPost(
      new NextRequest("http://localhost/api/collect", {
        method: "POST",
        headers: {
          "user-agent": "Googlebot/2.1",
        },
        body: JSON.stringify({ type: "pageview", path: "/" }),
      })
    );
    expect(botRes.status).toBe(204);

    // 3. Invalid payload -> 400
    const badRes = await collectPost(
      new NextRequest("http://localhost/api/collect", {
        method: "POST",
        headers: {
          "user-agent": baseUa,
          "x-real-ip": `198.51.101.${Math.floor(Math.random() * 200) + 1}`,
        },
        body: JSON.stringify({ type: "pageview", path: "no-leading-slash" }),
      })
    );
    expect(badRes.status).toBe(400);

    // 4. Valid pageview & whatsapp_click -> 204 with Cache-Control: no-store & no Set-Cookie
    const ip = `198.51.102.${Math.floor(Math.random() * 200) + 1}`;
    const okRes = await collectPost(
      new NextRequest("http://localhost/api/collect", {
        method: "POST",
        headers: {
          "user-agent": baseUa,
          host: "example.com",
          "x-real-ip": ip,
        },
        body: JSON.stringify({
          type: "pageview",
          path: "/start?step=2",
          referrer: "https://www.google.com/",
        }),
      })
    );
    expect(okRes.status).toBe(204);
    expect(okRes.headers.get("cache-control")).toBe("no-store");
    expect(okRes.headers.get("set-cookie")).toBeNull();

    const waRes = await collectPost(
      new NextRequest("http://localhost/api/collect", {
        method: "POST",
        headers: {
          "user-agent": baseUa,
          host: "example.com",
          "x-real-ip": ip,
        },
        body: JSON.stringify({
          type: "whatsapp_click",
          path: "/start",
          context: "configurator",
        }),
      })
    );
    expect(waRes.status).toBe(204);
    expect(waRes.headers.get("set-cookie")).toBeNull();
  });
});

// Keep vi referenced so unused import lint doesn't trigger if mocks are added later
void vi;
