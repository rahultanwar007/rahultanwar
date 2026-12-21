import { NextRequest, NextResponse } from "next/server";
import {
  fetchLiveScreenshotBuffer,
  type ScreenshotViewport,
} from "@/lib/screenshot";
import { getRedisClient } from "@/lib/redis";
import {
  isAllowedScreenshotTarget,
  normalizeScreenshotTarget as normalizeTarget,
} from "@/lib/screenshot-allowlist";
import { rateLimit } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/request-ip";

const CACHE_TTL_SECONDS = 86400; // 24 hours

/**
 * Redis + Edge-cached live screenshot fallback proxy.
 * Used when a project has a Live URL without persisted Cloudinary screenshots yet.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawUrl = searchParams.get("url");
  const viewportParam = searchParams.get("viewport");
  const viewport: ScreenshotViewport =
    viewportParam === "mobile" ? "mobile" : "desktop";

  if (!rawUrl) {
    return NextResponse.json(
      { error: "Missing url query parameter" },
      { status: 400 }
    );
  }

  const normalizedUrl = normalizeTarget(rawUrl);
  if (!normalizedUrl) {
    return NextResponse.json(
      { error: "Invalid target URL" },
      { status: 400 }
    );
  }

  const limit = await rateLimit({
    key: `screenshot:${await getClientIp()}`,
    limit: 60,
    windowInSeconds: 60,
  });
  if (!limit.success) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  if (!(await isAllowedScreenshotTarget(normalizedUrl))) {
    return NextResponse.json(
      { error: "Target not allowed" },
      { status: 403 }
    );
  }

  const redisKey = `screenshot:v1:${viewport}:${normalizedUrl}`;

  // 1. Check Redis cache first for fast mobile/desktop response
  try {
    const redis = await getRedisClient();
    if (redis) {
      const cached = await redis.get(redisKey);
      if (cached) {
        const parsed = JSON.parse(cached) as { data: string; contentType: string };
        return new NextResponse(Buffer.from(parsed.data, "base64"), {
          status: 200,
          headers: {
            "Content-Type": parsed.contentType || "image/png",
            "Cache-Control":
              "public, max-age=86400, s-maxage=86400, stale-while-revalidate=86400",
            "X-Screenshot-Cache": "HIT",
          },
        });
      }
    }
  } catch {
    // Non-fatal: continue to upstream capture if Redis read fails
  }

  // 2. Capture from upstream & populate Redis for 24h
  try {
    const { buffer, contentType } = await fetchLiveScreenshotBuffer(
      normalizedUrl,
      viewport
    );

    try {
      const redis = await getRedisClient();
      if (redis) {
        await redis.set(
          redisKey,
          JSON.stringify({
            data: buffer.toString("base64"),
            contentType,
          }),
          "EX",
          CACHE_TTL_SECONDS
        );
      }
    } catch {
      // Non-fatal if Redis write fails
    }

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control":
          "public, max-age=86400, s-maxage=86400, stale-while-revalidate=86400",
        "X-Screenshot-Cache": "MISS",
      },
    });
  } catch (err) {
    console.warn("[/api/screenshot] Capture failed:", (err as Error).message);
    return NextResponse.json(
      { error: "Failed to capture screenshot" },
      { status: 502 }
    );
  }
}
