import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const settings = await prisma.siteSettings.findUnique({
    where: { id: "singleton" },
    include: { resumeMedia: true },
  });

  if (!settings?.resumeMedia?.url) {
    return NextResponse.json(
      { error: "Resume not found or not yet uploaded" },
      { status: 404 }
    );
  }

  // Increment download counter asynchronously
  prisma.siteSettings
    .update({
      where: { id: "singleton" },
      data: { resumeDownloads: { increment: 1 } },
    })
    .catch((err) => console.error("[resume] failed to increment counter:", err));

  return NextResponse.redirect(settings.resumeMedia.url, 307);
}

