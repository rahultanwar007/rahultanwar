import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { recaptureProjectScreenshots } from "@/lib/screenshot-sync";

/**
 * Daily automated refresh endpoint for live project screenshots.
 * Can be called via Vercel Cron or external scheduler once per day.
 */
export async function GET(req: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret) {
    const authHeader = req.headers.get("authorization");
    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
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
      results.push({
        slug: p.slug,
        status: "failed",
        error: (err as Error).message,
      });
    }
  }

  return NextResponse.json({
    refreshedCount: results.filter((r) => r.status === "refreshed").length,
    results,
  });
}
