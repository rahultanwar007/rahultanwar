export type HealthCheckStatus = "pass" | "warn" | "fail";

export interface HealthCheckItem {
  key: "speed" | "https" | "google" | "mobile" | "contact";
  label: string;
  status: HealthCheckStatus;
  summary: string;
  detail: string;
}

export interface HealthCheckReport {
  id: string;
  url: string;
  hostname: string;
  score: number;
  grade: "Great" | "Needs work" | "Losing customers";
  mobileScore: number | null;
  lcpSeconds: number | null;
  checks: HealthCheckItem[];
  whatsappSummary: string;
  createdAt: string;
}

export interface PageSpeedMetrics {
  mobileScore: number | null;
  lcpSeconds: number | null;
}

/**
 * Queries Google PageSpeed Insights (mobile) when reachable.
 * Gracefully returns null metrics on quota/network errors.
 */
export async function fetchPageSpeedMobile(
  url: string,
  fetchFn: typeof fetch = fetch
): Promise<PageSpeedMetrics> {
  try {
    const endpoint = new URL(
      "https://www.googleapis.com/pagespeedonline/v5/runPagespeed"
    );
    endpoint.searchParams.set("url", url);
    endpoint.searchParams.set("strategy", "mobile");
    endpoint.searchParams.set("category", "performance");

    const apiKey = process.env.PAGESPEED_API_KEY;
    if (apiKey) {
      endpoint.searchParams.set("key", apiKey);
    }

    const res = await fetchFn(endpoint.toString(), {
      signal: AbortSignal.timeout(9000),
    });
    if (!res.ok) {
      return { mobileScore: null, lcpSeconds: null };
    }

    const data = (await res.json()) as {
      lighthouseResult?: {
        categories?: {
          performance?: { score?: number | null };
        };
        audits?: {
          "largest-contentful-paint"?: { numericValue?: number | null };
        };
      };
    };

    const rawScore = data.lighthouseResult?.categories?.performance?.score;
    const rawLcpMs =
      data.lighthouseResult?.audits?.["largest-contentful-paint"]?.numericValue;

    const mobileScore =
      typeof rawScore === "number" ? Math.round(rawScore * 100) : null;
    const lcpSeconds =
      typeof rawLcpMs === "number"
        ? Math.round((rawLcpMs / 1000) * 10) / 10
        : null;

    return { mobileScore, lcpSeconds };
  } catch {
    return { mobileScore: null, lcpSeconds: null };
  }
}

function extractMetaDescription(html: string): string {
  const matchA = html.match(
    /<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/i
  );
  if (matchA?.[1]) return matchA[1].trim();

  const matchB = html.match(
    /<meta\b[^>]*content=["']([^"']*)["'][^>]*name=["']description["'][^>]*>/i
  );
  return matchB?.[1]?.trim() || "";
}

/**
 * Inspects HTML signals and translates them into plain-language results.
 */
export function analyzeHtml(
  finalUrl: string,
  html: string,
  hasSitemap: boolean
): Omit<HealthCheckItem, never>[] {
  // 1. HTTPS / padlock
  const isHttps = finalUrl.startsWith("https://");
  const httpsItem: HealthCheckItem = isHttps
    ? {
        key: "https",
        label: "Security padlock",
        status: "pass",
        summary: "Your site uses a secure connection visitors trust.",
        detail: "Customers see the padlock icon and no browser warnings.",
      }
    : {
        key: "https",
        label: "Security padlock",
        status: "fail",
        summary: "Browsers show a 'Not Secure' warning to your visitors.",
        detail:
          "Many customers leave straight away when they see a security warning.",
      };

  // 2. Google readiness (title + description + sitemap)
  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const titleText = titleMatch?.[1]?.replace(/\s+/g, " ").trim() || "";
  const descriptionText = extractMetaDescription(html);

  const hasTitle = titleText.length >= 5;
  const hasDesc = descriptionText.length >= 20;
  const googleSignals = [hasTitle, hasDesc, hasSitemap].filter(Boolean).length;

  let googleItem: HealthCheckItem;
  if (googleSignals === 3) {
    googleItem = {
      key: "google",
      label: "Shows up properly on Google",
      status: "pass",
      summary: "Google can read your page title, summary, and site map.",
      detail: "Your listing has the essentials to look clear in search results.",
    };
  } else if (googleSignals >= 1) {
    const missing: string[] = [];
    if (!hasTitle) missing.push("a clear page title");
    if (!hasDesc) missing.push("a search summary");
    if (!hasSitemap) missing.push("a site index for Google");
    googleItem = {
      key: "google",
      label: "Shows up properly on Google",
      status: "warn",
      summary: `Your page is missing ${missing.join(" and ")}.`,
      detail:
        "Fixing this helps Google show the right message when customers search for you.",
    };
  } else {
    googleItem = {
      key: "google",
      label: "Shows up properly on Google",
      status: "fail",
      summary: "Google doesn't have a clear title or summary for your page.",
      detail:
        "Without these basics, your business is much harder to find in search.",
    };
  }

  // 3. Mobile viewport
  const hasViewport =
    /<meta\b[^>]*name=["']viewport["'][^>]*width=device-width/i.test(html) ||
    /<meta\b[^>]*width=device-width[^>]*name=["']viewport["']/i.test(html);

  const mobileItem: HealthCheckItem = hasViewport
    ? {
        key: "mobile",
        label: "Looks right on a phone",
        status: "pass",
        summary: "Your page adjusts cleanly to fit mobile screens.",
        detail: "Visitors don't have to pinch and zoom to read your text.",
      }
    : {
        key: "mobile",
        label: "Looks right on a phone",
        status: "fail",
        summary: "Your site isn't set up to resize cleanly for phone screens.",
        detail:
          "Text and buttons can look tiny on phones, causing visitors to leave.",
      };

  // 4. WhatsApp / Phone contact
  const hasDirectChatOrCall =
    /(?:wa\.me\/|api\.whatsapp\.com|whatsapp:\/\/|tel:)/i.test(html);
  const hasFallbackContact = /(?:mailto:|\/contact\b)/i.test(html);

  let contactItem: HealthCheckItem;
  if (hasDirectChatOrCall) {
    contactItem = {
      key: "contact",
      label: "Easy to message or call",
      status: "pass",
      summary: "Visitors can tap to message you on WhatsApp or call right away.",
      detail: "Clear contact buttons turn mobile visitors into real enquiries.",
    };
  } else if (hasFallbackContact) {
    contactItem = {
      key: "contact",
      label: "Easy to message or call",
      status: "warn",
      summary: "We found a contact link, but no one-tap WhatsApp or call button.",
      detail:
        "Adding a WhatsApp button makes it twice as easy for phone visitors to reach you.",
    };
  } else {
    contactItem = {
      key: "contact",
      label: "Easy to message or call",
      status: "fail",
      summary: "No clear WhatsApp, call, or contact button was found on this page.",
      detail:
        "If customers can't see how to reach you in seconds, they move on.",
    };
  }

  return [httpsItem, googleItem, mobileItem, contactItem];
}

export function buildHealthCheckReport(input: {
  id: string;
  finalUrl: string;
  html: string;
  hasSitemap: boolean;
  mobileScore: number | null;
  lcpSeconds: number | null;
}): HealthCheckReport {
  const { id, finalUrl, html, hasSitemap, mobileScore, lcpSeconds } = input;
  const hostname = new URL(finalUrl).hostname.replace(/^www\./, "");

  let speedItem: HealthCheckItem;
  let speedPoints = 10;

  if (lcpSeconds !== null) {
    if (lcpSeconds <= 2.5) {
      speedPoints = 20;
      speedItem = {
        key: "speed",
        label: "Mobile loading speed",
        status: "pass",
        summary: `Your site opens in ${lcpSeconds}s on a phone.`,
        detail: "Fast loading keeps visitors reading instead of tapping back.",
      };
    } else if (lcpSeconds <= 4.0) {
      speedPoints = 10;
      speedItem = {
        key: "speed",
        label: "Mobile loading speed",
        status: "warn",
        summary: `Your site takes ${lcpSeconds}s to open on a phone.`,
        detail:
          "Most visitors leave if a page takes over 3 seconds. Trimming heavy images helps.",
      };
    } else {
      speedPoints = 0;
      speedItem = {
        key: "speed",
        label: "Mobile loading speed",
        status: "fail",
        summary: `Your site takes ${lcpSeconds}s to open on a phone.`,
        detail:
          "Most visitors leave after 3 seconds, so slow loading is costing you enquiries.",
      };
    }
  } else if (mobileScore !== null) {
    if (mobileScore >= 80) {
      speedPoints = 20;
      speedItem = {
        key: "speed",
        label: "Mobile loading speed",
        status: "pass",
        summary: `Your mobile speed score is ${mobileScore}/100.`,
        detail: "Pages open quickly on a standard phone connection.",
      };
    } else if (mobileScore >= 50) {
      speedPoints = 10;
      speedItem = {
        key: "speed",
        label: "Mobile loading speed",
        status: "warn",
        summary: `Your mobile speed score is ${mobileScore}/100.`,
        detail: "There is room to make your site open noticeably faster on phones.",
      };
    } else {
      speedPoints = 0;
      speedItem = {
        key: "speed",
        label: "Mobile loading speed",
        status: "fail",
        summary: `Your mobile speed score is ${mobileScore}/100.`,
        detail: "Slow phone loading makes customers drop off before reading.",
      };
    }
  } else {
    speedPoints = 10;
    speedItem = {
      key: "speed",
      label: "Mobile loading speed",
      status: "warn",
      summary: "We couldn't measure phone speed right now — try again in a minute.",
      detail: "The other checks below still show how your page is doing today.",
    };
  }

  const htmlChecks = analyzeHtml(finalUrl, html, hasSitemap);
  const checks: HealthCheckItem[] = [speedItem, ...htmlChecks];

  const htmlPoints = htmlChecks.reduce(
    (acc, item) =>
      acc + (item.status === "pass" ? 20 : item.status === "warn" ? 10 : 0),
    0
  );
  const score = Math.max(0, Math.min(100, speedPoints + htmlPoints));

  const grade: HealthCheckReport["grade"] =
    score >= 80 ? "Great" : score >= 50 ? "Needs work" : "Losing customers";

  const issues = checks
    .filter((c) => c.status !== "pass")
    .slice(0, 3)
    .map((c) => c.label.toLowerCase());

  const whatsappSummary =
    issues.length > 0
      ? `Hi! I checked ${hostname} on your Website Health Check (scored ${score}/100). I'd like help fixing: ${issues.join(", ")}.`
      : `Hi! I checked ${hostname} on your Website Health Check (scored ${score}/100) and want to see how we can get even more customers.`;

  return {
    id,
    url: finalUrl,
    hostname,
    score,
    grade,
    mobileScore,
    lcpSeconds,
    checks,
    whatsappSummary,
    createdAt: new Date().toISOString(),
  };
}
