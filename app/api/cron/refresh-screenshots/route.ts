import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { recaptureProjectScreenshots } from "@/lib/screenshot-sync";
import { checkCronAuth } from "@/lib/cron-auth";

/**
 * Daily automated refresh endpoint for live project screenshots.
 * Can be called via Vercel Cron or external scheduler once per day.
 */
export async function GET(req: NextRequest) {
  const authStatus = checkCronAuth(req.headers.get("authorization"));
  if (authStatus === "unconfigured") {
    return NextResponse.json(
      { error: "Cron is not configured" },
      { status: 503 }
    );
  }
  if (authStatus !== "ok") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

  const staleProjects = await prisma.project.findMany({
    where: {
      status: "PUBLISHED",
      liveUrl: { not: null },
      OR: [
        { screenshotCapturedAt: null },
        { screenshotCapturedAt: { lt: oneDayAgo } },
      ],
    },
    select: { id: true, slug: true },
  });

  const results = [];
  for (const p of staleProjects) {
    try {
      await recaptureProjectScreenshots(p.id);
      results.push({ slug: p.slug, status: "refreshed" });
    } catch (err) {
      console.error(`[cron] screenshot refresh failed for ${p.slug}:`, err);
      results.push({
        slug: p.slug,
        status: "failed",
      });
    }
  }

  try {
    for (const tag of ["posts", "tags", "homepage"]) {
      (revalidateTag as (tag: string, profile?: string) => void)(tag, "max");
    }
  } catch {
    // No-op outside Next.js request context
  }

  return NextResponse.json({
    refreshedCount: results.filter((r) => r.status === "refreshed").length,
    revalidatedPosts: true,
    results,
  });
}
