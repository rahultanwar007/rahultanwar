import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getStorage } from "@/lib/storage";
import { fetchLiveScreenshotBuffer } from "@/lib/screenshot";

function safeRevalidateTag(...tags: string[]) {
  try {
    for (const tag of tags) {
      (revalidateTag as (tag: string, profile?: string) => void)(tag, "max");
    }
  } catch {
    // No-op outside Next.js request context
  }
}

/**
 * Captures fresh desktop (1440x900) and mobile (390x844) screenshots for a project,
 * uploads them to configured cloud storage (Cloudinary/S3), links them to the project,
 * and cleans up the old Media records & remote storage files.
 */
export async function recaptureProjectScreenshots(projectId: string) {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: {
      coverMedia: true,
      mobileCoverMedia: true,
    },
  });

  if (!project) {
    throw new Error("Project not found");
  }
  if (!project.liveUrl) {
    throw new Error("Project does not have a Live URL configured");
  }

  const storage = getStorage();
  const timestamp = Date.now();

  // 1. Capture desktop & mobile screenshots in parallel
  const [desktopCapture, mobileCapture] = await Promise.all([
    fetchLiveScreenshotBuffer(project.liveUrl, "desktop"),
    fetchLiveScreenshotBuffer(project.liveUrl, "mobile"),
  ]);

  // 2. Upload both to Cloudinary / S3
  const [desktopUpload, mobileUpload] = await Promise.all([
    storage.upload(desktopCapture.buffer, {
      folder: "portfolio/screenshots",
      filename: `${project.slug}-desktop-${timestamp}.png`,
      contentType: desktopCapture.contentType,
    }),
    storage.upload(mobileCapture.buffer, {
      folder: "portfolio/screenshots",
      filename: `${project.slug}-mobile-${timestamp}.png`,
      contentType: mobileCapture.contentType,
    }),
  ]);

  // 3. Create new Media rows in DB
  const [newDesktopMedia, newMobileMedia] = await Promise.all([
    prisma.media.create({
      data: {
        provider: storage.name,
        key: desktopUpload.key,
        url: desktopUpload.url,
        width: desktopUpload.width,
        height: desktopUpload.height,
        mimeType: desktopUpload.mimeType,
        size: desktopUpload.size,
        alt: `${project.title} — Desktop View`,
      },
    }),
    prisma.media.create({
      data: {
        provider: storage.name,
        key: mobileUpload.key,
        url: mobileUpload.url,
        width: mobileUpload.width,
        height: mobileUpload.height,
        mimeType: mobileUpload.mimeType,
        size: mobileUpload.size,
        alt: `${project.title} — Mobile View`,
      },
    }),
  ]);

  const oldDesktopMedia = project.coverMedia;
  const oldMobileMedia = project.mobileCoverMedia;

  // 4. Link new screenshots to Project
  const updatedProject = await prisma.project.update({
    where: { id: project.id },
    data: {
      coverMediaId: newDesktopMedia.id,
      mobileCoverMediaId: newMobileMedia.id,
      screenshotCapturedAt: new Date(),
    },
    include: {
      coverMedia: true,
      mobileCoverMedia: true,
    },
  });

  // 5. Delete old assets from storage and Media table (only after new ones are safely saved)
  const oldCandidates = [oldDesktopMedia, oldMobileMedia].filter(
    (m): m is NonNullable<typeof m> =>
      Boolean(m && m.id !== newDesktopMedia.id && m.id !== newMobileMedia.id)
  );
  const uniqueOldMedia = Array.from(
    new Map(oldCandidates.map((m) => [m.id, m])).values()
  );

  for (const oldMedia of uniqueOldMedia) {
    try {
      await storage.delete(oldMedia.key);
    } catch (err) {
      console.warn(
        `[screenshot-sync] Failed deleting old storage file ${oldMedia.key}:`,
        err
      );
    }
    try {
      await prisma.media.delete({ where: { id: oldMedia.id } });
    } catch (err) {
      console.warn(
        `[screenshot-sync] Failed deleting old media row ${oldMedia.id}:`,
        err
      );
    }
  }

  safeRevalidateTag("projects", `project:${project.slug}`, "homepage");
  return updatedProject;
}
