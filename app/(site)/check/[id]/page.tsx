import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  XCircle,
} from "lucide-react";
import { BRAND_NAME } from "@/lib/brand";
import { getHealthCheckReport } from "@/lib/health-check/store";
import type { HealthCheckStatus } from "@/lib/health-check/analyzer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { CopyLinkButton } from "@/components/site/copy-link-button";
import { CtaStrip } from "@/components/site/cta-strip";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const report = await getHealthCheckReport(id);

  if (!report) {
    return {
      title: `Website Health Report | ${BRAND_NAME}`,
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${report.hostname} scored ${report.score}/100 | ${BRAND_NAME}`,
    description: `Website Health Check for ${report.hostname}: ${report.grade} (${report.score}/100).`,
    alternates: {
      canonical: `/check/${report.id}`,
    },
  };
}

function StatusBadge({ status }: { status: HealthCheckStatus }) {
  if (status === "pass") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-sm font-medium shrink-0">
        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
        <span>Good</span>
      </span>
    );
  }
  if (status === "warn") {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 text-sm font-medium shrink-0">
        <AlertTriangle className="h-4 w-4" aria-hidden="true" />
        <span>Needs work</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400 text-sm font-medium shrink-0">
      <XCircle className="h-4 w-4" aria-hidden="true" />
      <span>Fix needed</span>
    </span>
  );
}

async function ReportBody({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await connection();
  const { id } = await params;
  const report = await getHealthCheckReport(id);

  if (!report) {
    return (
      <Card className="gap-0 ring-0 rounded-3xl bento-card p-6 sm:p-10 text-center space-y-4">
        <h1 className="font-display text-2xl font-extrabold text-foreground">
          This report has expired or was not found
        </h1>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Run a fresh Website Health Check anytime — it takes about 10 seconds.
        </p>
        <div className="pt-2">
          <Link
            href="/check"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-95 transition"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Run a new check</span>
          </Link>
        </div>
      </Card>
    );
  }

  const scoreTone =
    report.score >= 80
      ? "text-emerald-500"
      : report.score >= 50
        ? "text-amber-500"
        : "text-rose-500";

  return (
    <div className="space-y-8">
      <Card className="gap-0 ring-0 rounded-3xl bento-card p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="secondary"
                className="h-auto px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
              >
                Website Health Report
              </Badge>
              <a
                href={report.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition"
              >
                <span>{report.hostname}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-foreground">
              {report.hostname} — {report.grade}
            </h1>

            <p className="text-sm sm:text-base text-muted-foreground max-w-xl">
              Here is how your website looks to a customer opening it on their
              phone today.
            </p>
          </div>

          <div className="shrink-0 flex flex-col items-start md:items-end justify-center p-4 sm:p-5 rounded-2xl bg-secondary/60 border border-border">
            <span className="font-mono text-sm uppercase tracking-wider text-muted-foreground">
              Overall score
            </span>
            <div className={`font-display text-4xl font-extrabold ${scoreTone}`}>
              {report.score}
              <span className="text-lg text-muted-foreground font-semibold">
                /100
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-6 mt-6 border-t border-border">
          <WhatsAppButton
            label="Fix these on WhatsApp"
            message={report.whatsappSummary}
            className="h-auto py-2.5 px-5 rounded-xl"
          />
          <CopyLinkButton />
          <Link
            href="/check"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline px-2 py-2"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Check another website</span>
          </Link>
        </div>
      </Card>

      <div className="space-y-3">
        {report.checks.map((item) => (
          <Card
            key={item.key}
            className="gap-0 ring-0 rounded-2xl bento-card p-5 sm:p-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div className="space-y-1">
                <h2 className="font-display text-base sm:text-lg font-bold text-foreground">
                  {item.label}
                </h2>
                <p className="text-sm sm:text-base text-foreground/90 font-medium">
                  {item.summary}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.detail}
                </p>
              </div>
              <StatusBadge status={item.status} />
            </div>
          </Card>
        ))}
      </div>

      <CtaStrip
        title="Ready to turn these fixes into more customer enquiries?"
        description="Chat with us on WhatsApp and we'll walk through your report together."
        primaryLabel="Fix these on WhatsApp"
        whatsappMessage={report.whatsappSummary}
      />
    </div>
  );
}

export default function HealthCheckReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <section className="py-10 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <Card className="gap-0 ring-0 rounded-3xl bento-card p-8 text-center">
              <p className="text-sm text-muted-foreground">
                Loading your website report...
              </p>
            </Card>
          }
        >
          <ReportBody params={params} />
        </Suspense>
      </div>
    </section>
  );
}
