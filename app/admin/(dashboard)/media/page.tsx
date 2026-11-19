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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Media Library
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Upload and manage images and downloadable assets for your portfolio and blog.
        </p>
      </div>

      <MediaManager initialMedia={media} />
    </div>
  );
}

