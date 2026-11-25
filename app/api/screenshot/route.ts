import { NextRequest, NextResponse } from "next/server";
import {
  fetchLiveScreenshotBuffer,
  type ScreenshotViewport,
} from "@/lib/screenshot";

/**
 * Edge-cached live screenshot proxy.
 * Caches screenshots daily (86400s) with 24h stale-while-revalidate.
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

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(rawUrl);
    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      throw new Error("Invalid protocol");
    }
  } catch {
    return NextResponse.json(
      { error: "Invalid target URL" },
      { status: 400 }
    );
  }

  try {
    const { buffer, contentType } = await fetchLiveScreenshotBuffer(
      parsedUrl.toString(),
      viewport
    );

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": contentType,
        // Daily edge cache (24h = 86400s) with 24h background stale-while-revalidate
        "Cache-Control":
          "public, max-age=86400, s-maxage=86400, stale-while-revalidate=86400",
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
