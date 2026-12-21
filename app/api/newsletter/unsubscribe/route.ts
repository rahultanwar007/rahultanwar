import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";
import { resolveClientIp } from "@/lib/request-ip";
import { verifyUnsubscribeToken } from "@/lib/signed-tokens";

const tokenSchema = z.string().trim().min(10).max(2048);

/**
 * Redirects GET clicks (and email link scanners) to the confirmation page
 * without mutating subscription state on GET.
 */
export function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token") || "";
  const target = new URL("/unsubscribe", req.nextUrl.origin);
  if (token) {
    target.searchParams.set("token", token);
  }
  return NextResponse.redirect(target, 307);
}

/**
 * Confirms unsubscribe via POST (supports JSON body, form data, or RFC 8058 one-click query token).
 */
export async function POST(req: NextRequest) {
  const ip = resolveClientIp(req.headers);
  const limitResult = await rateLimit({
    key: `unsub:${ip}`,
    limit: 20,
    windowInSeconds: 3600,
  });

  if (!limitResult.success) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Cache-Control": "no-store" } }
    );
  }

  let rawToken: string | null = req.nextUrl.searchParams.get("token");

  if (!rawToken) {
    const contentType = req.headers.get("content-type") || "";
    try {
      if (contentType.includes("application/json")) {
        const body = (await req.json()) as { token?: unknown };
        if (typeof body?.token === "string") {
          rawToken = body.token;
        }
      } else if (
        contentType.includes("application/x-www-form-urlencoded") ||
        contentType.includes("multipart/form-data")
      ) {
        const form = await req.formData();
        const value = form.get("token");
        if (typeof value === "string") {
          rawToken = value;
        }
      }
    } catch {
      // Malformed body
    }
  }

  const parsedToken = tokenSchema.safeParse(rawToken);
  if (!parsedToken.success) {
    return NextResponse.json(
      { ok: false, error: "Missing or invalid unsubscribe token." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const email = verifyUnsubscribeToken(parsedToken.data);
  if (!email) {
    return NextResponse.json(
      { ok: false, error: "This unsubscribe link is invalid or expired." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  await prisma.subscriber.updateMany({
    where: { email },
    data: { subscribed: false },
  });

  return NextResponse.json(
    { ok: true, email },
    { headers: { "Cache-Control": "no-store" } }
  );
}
