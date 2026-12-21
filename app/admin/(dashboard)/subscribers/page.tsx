import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { env, SITE_EMAIL } from "@/lib/env";
import { SITE_URL } from "@/lib/brand";
import { SubscribersClient } from "./subscribers-client";
import { SendNewsletterCard } from "./send-newsletter-card";

export const metadata = {
  title: "Subscribers | Admin",
};

export default async function AdminSubscribersPage() {
  const [subscribers, posts] = await Promise.all([
    prisma.subscriber.findMany({
      orderBy: { createdAt: "desc" },
    }),
    prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        status: true,
      },
    }),
  ]);

  const activeCount = subscribers.filter((s) => s.subscribed).length;
  const isResendConfigured = Boolean(
    env.RESEND_API_KEY || process.env.RESEND_API_KEY
  );

  return (
        <div className="space-y-5">
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white">
              Subscribers
            </h1>
            <p className="font-mono text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
              /api/admin/subscribers/export
            </p>
          </div>

          <SendNewsletterCard
            posts={posts}
            activeCount={activeCount}
            isResendConfigured={isResendConfigured}
            siteUrl={SITE_URL}
            testEmail={SITE_EMAIL}
          />

            <Suspense
              fallback={
                <div className="p-8 text-center text-sm text-zinc-400">
                  Loading subscribers...
                </div>
              }
            >
              <SubscribersClient initialSubscribers={subscribers} />
            </Suspense>
        </div>
        );
}
