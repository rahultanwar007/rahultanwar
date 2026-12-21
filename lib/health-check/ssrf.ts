import dns from "node:dns";
import net from "node:net";

export type LookupAddress = { address: string; family: number };
export type LookupFn = (hostname: string) => Promise<LookupAddress[]>;

const defaultLookup: LookupFn = (hostname) =>
  dns.promises.lookup(hostname, { all: true });

const BLOCKED_HOSTNAMES = new Set([
  "localhost",
  "localhost.localdomain",
  "ip6-localhost",
  "ip6-loopback",
  "metadata.google.internal",
  "metadata",
]);

/**
 * Normalizes a user-entered website URL and rejects unsafe protocols,
 * embedded credentials, non-standard ports, and local/internal hostnames.
 */
export function normalizeCheckUrl(raw: string): URL | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 500) return null;

  // Reject explicit non-http(s) schemes like file://, javascript:, ftp://
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed) && !/^https?:/i.test(trimmed)) {
    return null;
  }

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(withProtocol);
  } catch {
    return null;
  }

  if (!["http:", "https:"].includes(parsed.protocol)) return null;
  if (parsed.username || parsed.password) return null;
  if (parsed.port && !["80", "443"].includes(parsed.port)) return null;

  const host = parsed.hostname.toLowerCase();
  if (!host || host.length > 253) return null;
  if (
    BLOCKED_HOSTNAMES.has(host) ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host.endsWith(".localhost")
  ) {
    return null;
  }

  // Must have a dot unless it's a public IP literal (which assertPublicHost checks)
  if (!host.includes(".") && net.isIP(host) === 0) return null;

  parsed.hash = "";
  return parsed;
}

function isPrivateIPv4(ip: string): boolean {
  const parts = ip.split(".").map((n) => Number(n));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b, c] = parts;

  if (a === 0) return true; // 0.0.0.0/8
  if (a === 10) return true; // 10.0.0.0/8
  if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 (CGNAT)
  if (a === 127) return true; // 127.0.0.0/8 loopback
  if (a === 169 && b === 254) return true; // 169.254.0.0/16 link-local / cloud metadata
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
  if (a === 192 && b === 0 && c === 0) return true; // 192.0.0.0/24
  if (a === 192 && b === 168) return true; // 192.168.0.0/16
  if (a === 198 && (b === 18 || b === 19)) return true; // 198.18.0.0/15
  if (a >= 224) return true; // multicast & reserved (224.0.0.0/4, 240.0.0.0/4)

  return false;
}

/**
 * Returns true if an IPv4 or IPv6 address is private, loopback, link-local,
 * multicast, or otherwise non-routable.
 */
export function isPrivateIp(ip: string): boolean {
  const normalized = ip.trim().toLowerCase().split("%")[0];
  if (!normalized) return true;

  if (net.isIPv4(normalized)) {
    return isPrivateIPv4(normalized);
  }

  // IPv4-mapped IPv6 (e.g. ::ffff:127.0.0.1)
  if (normalized.startsWith("::ffff:")) {
    const mapped = normalized.slice(7);
    if (net.isIPv4(mapped)) {
      return isPrivateIPv4(mapped);
    }
  }

  if (net.isIPv6(normalized)) {
    if (normalized === "::" || normalized === "::1") return true;
    // fc00::/7 (Unique local addresses: fc00..fdff)
    if (normalized.startsWith("fc") || normalized.startsWith("fd")) return true;
    // fe80::/10 (Link-local: fe80..febf)
    if (/^fe[89ab]/.test(normalized)) return true;
    // ff00::/8 (Multicast)
    if (normalized.startsWith("ff")) return true;
    return false;
  }

  return true;
}

/**
 * Resolves `hostname` via DNS and throws if any returned IP is private/local.
 */
export async function assertPublicHost(
  hostname: string,
  lookupFn: LookupFn = defaultLookup
): Promise<void> {
  const cleanHost = hostname.replace(/^\[|\]$/g, "");
  if (net.isIP(cleanHost) !== 0) {
    if (isPrivateIp(cleanHost)) {
      throw new Error("Target address is not publicly reachable.");
    }
    return;
  }

  const records = await lookupFn(cleanHost);
  if (!records || records.length === 0) {
    throw new Error("Could not resolve website address.");
  }

  for (const record of records) {
    if (isPrivateIp(record.address)) {
      throw new Error("Target address is not publicly reachable.");
    }
  }
}

export interface SafeFetchOptions {
  fetchFn?: typeof fetch;
  lookupFn?: LookupFn;
  maxRedirects?: number;
  maxBytes?: number;
  timeoutMs?: number;
}

async function readLimitedText(
  res: Response,
  maxBytes: number
): Promise<string> {
  if (!res.body) {
    const text = await res.text();
    return text.slice(0, maxBytes);
  }

  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (total < maxBytes) {
      const { done, value } = await reader.read();
      if (done || !value) break;
      const remaining = maxBytes - total;
      if (value.byteLength > remaining) {
        chunks.push(value.subarray(0, remaining));
        total += remaining;
        await reader.cancel().catch(() => {});
        break;
      }
      chunks.push(value);
      total += value.byteLength;
    }
  } finally {
    reader.releaseLock();
  }

  return Buffer.concat(chunks).toString("utf8");
}

/**
 * Fetches HTML safely with SSRF protection on every redirect hop,
 * a strict timeout (5s default), and a 1 MB response body cap.
 */
export async function safeFetchHtml(
  rawUrl: string,
  opts: SafeFetchOptions = {}
): Promise<{ finalUrl: string; status: number; html: string }> {
  const fetchFn = opts.fetchFn ?? fetch;
  const lookupFn = opts.lookupFn ?? defaultLookup;
  const maxRedirects = opts.maxRedirects ?? 3;
  const maxBytes = opts.maxBytes ?? 1_048_576; // 1 MB
  const timeoutMs = opts.timeoutMs ?? 5000;

  let current = normalizeCheckUrl(rawUrl);
  if (!current) {
    throw new Error("Please enter a valid public website address.");
  }

  for (let hop = 0; hop <= maxRedirects; hop++) {
    await assertPublicHost(current.hostname, lookupFn);

    const res = await fetchFn(current.toString(), {
      method: "GET",
      redirect: "manual",
      signal: AbortSignal.timeout(timeoutMs),
      headers: {
        "User-Agent": "ClickGrowSiteCheck/1.0 (+https://tnwr.in/check)",
        Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
      },
    });

    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("location");
      if (!location) {
        throw new Error("Redirect missing target location.");
      }
      if (hop === maxRedirects) {
        throw new Error("Too many redirects while loading website.");
      }
      const nextUrl = normalizeCheckUrl(
        new URL(location, current.toString()).toString()
      );
      if (!nextUrl) {
        throw new Error("Redirect pointed to an invalid address.");
      }
      current = nextUrl;
      continue;
    }

    const html = await readLimitedText(res, maxBytes);
    return {
      finalUrl: current.toString(),
      status: res.status,
      html,
    };
  }

  throw new Error("Too many redirects while loading website.");
}

/**
 * Checks whether a path on the target origin returns HTTP 2xx, with SSRF guard.
 */
export async function safeCheckPathExists(
  origin: string,
  pathname: string,
  opts: Pick<SafeFetchOptions, "fetchFn" | "lookupFn"> = {}
): Promise<boolean> {
  const fetchFn = opts.fetchFn ?? fetch;
  const lookupFn = opts.lookupFn ?? defaultLookup;

  const target = normalizeCheckUrl(`${origin.replace(/\/$/, "")}${pathname}`);
  if (!target) return false;

  try {
    await assertPublicHost(target.hostname, lookupFn);
    const res = await fetchFn(target.toString(), {
      method: "HEAD",
      redirect: "manual",
      signal: AbortSignal.timeout(3000),
      headers: {
        "User-Agent": "ClickGrowSiteCheck/1.0 (+https://tnwr.in/check)",
      },
    });
    return res.ok;
  } catch {
    return false;
  }
}
