import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { BRAND_NAME } from "@/lib/brand";
import { verifyUnsubscribeToken } from "@/lib/signed-tokens";
import { UnsubscribeConfirm } from "@/components/site/unsubscribe-confirm";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: `Unsubscribe | ${BRAND_NAME}`,
  robots: { index: false, follow: false },
};

export default function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <Card className="p-6 sm:p-8 rounded-2xl bento-card ring-0 space-y-4">
        <h1 className="font-display text-2xl font-extrabold text-foreground">
          Newsletter preferences
        </h1>

        <Suspense
          fallback={
            <p className="text-sm text-muted-foreground">
              Checking your unsubscribe link...
            </p>
          }
        >
          <UnsubscribeContent searchParams={searchParams} />
        </Suspense>
      </Card>
    </div>
  );
}

async function UnsubscribeContent({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  const email = verifyUnsubscribeToken(token);

  if (!token || !email) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          This unsubscribe link is missing or invalid. If you still want to be
          removed, reply to any newsletter email or reach out on the contact
          page.
        </p>
        <Link
          href="/"
          className="inline-flex px-4 py-2.5 rounded-xl border border-border text-sm font-medium text-foreground hover:bg-secondary/60 transition"
        >
          Back to home
        </Link>
      </div>
    );
  }

  return <UnsubscribeConfirm token={token} email={email} />;
}
