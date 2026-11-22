import { prisma } from "@/lib/prisma";
import { MediaManager } from "./media-manager";

export const metadata = {
  title: "Media Library | Admin",
};

export default async function AdminMediaPage() {
  const media = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white">
          Media Library
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          Unified StorageProvider (S3 / Cloudinary) for portfolio images and PDF assets.
        </p>
      </div>

      <MediaManager initialMedia={media} />
    </div>
  );
}
