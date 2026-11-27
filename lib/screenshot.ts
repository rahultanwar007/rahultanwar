export type ScreenshotViewport = "desktop" | "mobile";

/**
 * Optimizes persisted Cloudinary screenshot URLs with automatic format
 * negotiation (WebP/AVIF), smart compression, and viewport-appropriate widths
 * so mobile visitors don't download full-resolution uncompressed PNGs.
 */
export function optimizeScreenshotUrl(
  url: string,
  viewport: ScreenshotViewport
): string {
  if (!url.includes("res.cloudinary.com/") || !url.includes("/image/upload/")) {
    return url;
  }

  // Avoid double-transforming URLs that already specify optimization directives
  if (/\/image\/upload\/[^/]*f_auto/.test(url)) {
    return url;
  }

  const width = viewport === "mobile" ? 540 : 1200;
  return url.replace(
    "/image/upload/",
    `/image/upload/f_auto,q_auto:good,w_${width}/`
  );
}

/**
 * Builds the primary Microlink screenshot API URL for a given URL and viewport.
 */
export function buildMicrolinkScreenshotUrl(
  targetUrl: string,
  viewport: ScreenshotViewport
): string {
  const base = `https://api.microlink.io/?url=${encodeURIComponent(
    targetUrl
  )}&screenshot=true&meta=false&embed=screenshot.url`;

  if (viewport === "mobile") {
    return `${base}&viewport.width=390&viewport.height=844&viewport.isMobile=true&viewport.deviceScaleFactor=2`;
  }

  return `${base}&viewport.width=1440&viewport.height=900&viewport.isMobile=false&viewport.deviceScaleFactor=2`;
}

/**
 * Builds the fallback WordPress mshots URL for a given URL and viewport.
 */
export function buildFallbackScreenshotUrl(
  targetUrl: string,
  viewport: ScreenshotViewport
): string {
  const width = viewport === "mobile" ? 480 : 1280;
  return `https://s0.wp.com/mshots/v1/${encodeURIComponent(
    targetUrl
  )}?w=${width}`;
}

/**
 * Fetches a live screenshot buffer from Microlink with automatic fallback to mshots.
 */
export async function fetchLiveScreenshotBuffer(
  targetUrl: string,
  viewport: ScreenshotViewport
): Promise<{ buffer: Buffer; contentType: string }> {
  const urls = [
    buildMicrolinkScreenshotUrl(targetUrl, viewport),
    buildFallbackScreenshotUrl(targetUrl, viewport),
  ];

  let lastError: Error | null = null;

  for (const upstreamUrl of urls) {
    try {
      const res = await fetch(upstreamUrl, {
        signal: AbortSignal.timeout(10000),
        headers: {
          "User-Agent": "tnwr-portfolio-screenshot-bot/1.0",
        },
      });

      if (!res.ok) {
        lastError = new Error(`Upstream returned HTTP ${res.status}`);
        continue;
      }

      const contentType = res.headers.get("content-type") || "image/png";
      if (!contentType.startsWith("image/")) {
        lastError = new Error(`Unexpected content-type: ${contentType}`);
        continue;
      }

      const arrayBuffer = await res.arrayBuffer();
      if (arrayBuffer.byteLength < 1000) {
        lastError = new Error("Captured image buffer was empty or too small");
        continue;
      }

      return {
        buffer: Buffer.from(arrayBuffer),
        contentType,
      };
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
    }
  }

  throw lastError || new Error("Failed to capture live screenshot");
}
