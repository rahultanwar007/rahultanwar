import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { SubscribersClient } from "./subscribers-client";

export const metadata = {
  title: "Subscribers | Admin",
};

export default async function AdminSubscribersPage() {
  const subscribers = await prisma.subscriber.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
        <div className="space-y-5">
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white">
              Subscribers
            </h1>
            <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
              /api/admin/subscribers/export
            </p>
          </div>

            <Suspense
              fallback={
                <div className="p-8 text-center text-xs text-zinc-400">
                  Loading subscribers...
                </div>
              }
            >
              <SubscribersClient initialSubscribers={subscribers} />
            </Suspense>
        </div>
        );
}
