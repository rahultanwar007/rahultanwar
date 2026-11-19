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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Newsletter Subscribers
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage your readership audience and export mailing lists.
          </p>
        </div>
      </div>

      <Suspense fallback={<div className="p-8 text-center text-slate-400">Loading subscribers...</div>}>
        <SubscribersClient initialSubscribers={subscribers} />
      </Suspense>
    </div>
  );
}

