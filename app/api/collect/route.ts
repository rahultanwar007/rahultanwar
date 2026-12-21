import { NextRequest, NextResponse } from "next/server";
import {
  classifyDevice,
  collectEventSchema,
  computeDailyVisitorHash,
  extractReferrerHost,
  formatDateKey,
  isBotUserAgent,
  isOptedOut,
  normalizeAnalyticsPath,
  recordAnalyticsEvent,
  shouldIgnorePath,
} from "@/lib/analytics";
import { getRateLimitHeaders, rateLimit } from "@/lib/rate-limit";
import { resolveClientIp } from "@/lib/request-ip";

const MAX_BODY_BYTES = 4096;

function noStoreEmpty(status = 204): NextResponse {
  return new NextResponse(null, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export async function POST(request: NextRequest) {
  if (isOptedOut(request.headers)) {
    return noStoreEmpty(204);
  }

  const ua = request.headers.get("user-agent");
  if (isBotUserAgent(ua)) {
    return noStoreEmpty(204);
  }

  const ip = resolveClientIp(request.headers);
  const rl = await rateLimit({
    key: `analytics:${ip}`,
    limit: 120,
    windowInSeconds: 60,
  });

  if (!rl.success) {
    return NextResponse.json(
      { error: "Too many requests" },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          ...getRateLimitHeaders(rl),
        },
      }
    );
  }

  let rawBody = "";
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Payload too large" },
      { status: 413, headers: { "Cache-Control": "no-store" } }
    );
  }

  let jsonBody: unknown;
  try {
    jsonBody = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON" },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const parsed = collectEventSchema.safeParse(jsonBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid analytics event" },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const normalizedPath = normalizeAnalyticsPath(parsed.data.path);
  if (!normalizedPath) {
    return NextResponse.json(
      { error: "Invalid path" },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (shouldIgnorePath(normalizedPath)) {
    return noStoreEmpty(204);
  }

  const dateKey = formatDateKey();
  const visitorHash = computeDailyVisitorHash(ip, ua ?? "", dateKey);
  const referrerHost = extractReferrerHost(
    parsed.data.referrer,
    request.headers.get("host")
  );
  const device = classifyDevice(ua, parsed.data.device);

  await recordAnalyticsEvent({
    type: parsed.data.type,
    path: normalizedPath,
    dateKey,
    visitorHash,
    referrerHost,
    device,
    context: parsed.data.context,
  });

  return noStoreEmpty(204);
}
