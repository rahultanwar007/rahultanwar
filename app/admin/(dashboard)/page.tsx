import Link from "next/link";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAnalyticsSummary } from "@/lib/analytics";
import { getRecentHealthCheckLeads } from "@/lib/health-check/store";
import { getRecentConfiguratorLeads } from "@/lib/configurator-leads";
import {
  detectLeadSource,
  LEAD_SOURCES,
  type LeadSource,
} from "@/lib/leads";
import {
  AnalyticsCard,
  type LeadSourceCount,
} from "@/components/admin/analytics-card";

export default async function AdminDashboardOverview() {
  await connection();

  const [
    projectsCount,
    postsCount,
    postsViewsSum,
    inquiries,
    allInquirySources,
    totalInquiriesCount,
    newInquiriesCount,
    subscribersCount,
    recentPosts,
    stats7,
    stats30,
    healthCheckLeads,
    configuratorLeads,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.post.count(),
    prisma.post.aggregate({ _sum: { views: true } }),
    prisma.inquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 4,
    }),
    prisma.inquiry.findMany({
      select: { projectType: true, message: true },
    }),
    prisma.inquiry.count(),
    prisma.inquiry.count({ where: { status: "NEW" } }),
    prisma.subscriber.count({ where: { subscribed: true } }),
    prisma.post.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { views: "desc" },
      take: 4,
      select: { id: true, title: true, slug: true, views: true },
    }),
    getAnalyticsSummary(7),
    getAnalyticsSummary(30),
    getRecentHealthCheckLeads(200),
    getRecentConfiguratorLeads(200),
  ]);

  const totalViews = postsViewsSum._sum.views || 0;

  const sourceCounts = new Map<LeadSource, number>([
    ["form", 0],
    ["health_check", 0],
    ["configurator", 0],
  ]);
  for (const row of allInquirySources) {
    const src = detectLeadSource(row);
    sourceCounts.set(src, (sourceCounts.get(src) ?? 0) + 1);
  }

  const leadsBySource: LeadSourceCount[] = LEAD_SOURCES.map((src) => ({
    source: src.id,
    label: src.label,
    count: sourceCounts.get(src.id) ?? 0,
    warmCount:
      src.id === "health_check"
        ? healthCheckLeads.length
        : src.id === "configurator"
          ? configuratorLeads.length
          : 0,
  }));

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-lg md:text-2xl font-extrabold text-zinc-900 dark:text-white">
            Dashboard Overview &amp; Telemetry
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
            Real-time database &amp; cache status ({postsCount} articles indexed)
          </p>
        </div>

        <span className="shrink-0 font-mono text-sm px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/25">
          ● Tags Synced
        </span>
      </div>

      {/* 5-Col Desktop / 2-Col Mobile KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-2.5 md:gap-4">
        <Link
          href="/admin/projects"
          className="p-4 rounded-2xl bento-card bento-card-interactive text-left"
        >
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            Projects
          </div>
          <div className="font-mono text-2xl font-bold text-zinc-900 dark:text-white mt-1">
            {projectsCount}
          </div>
        </Link>

        <Link
          href="/admin/posts"
          className="p-4 rounded-2xl bento-card bento-card-interactive text-left"
        >
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            Articles
          </div>
          <div className="font-mono text-2xl font-bold text-zinc-900 dark:text-white mt-1">
            {postsCount}
          </div>
        </Link>

        <Link
          href="/admin/posts"
          className="p-4 rounded-2xl bento-card bento-card-interactive text-left"
        >
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            Blog Views
          </div>
          <div className="font-mono text-2xl font-bold text-primary mt-1">
            {totalViews.toLocaleString()}
          </div>
        </Link>

        <Link
          href="/admin/inquiries"
          className="p-4 rounded-2xl bento-card bento-card-interactive text-left"
        >
          <div className="flex items-center justify-between gap-2 text-sm text-zinc-500 dark:text-zinc-400">
            <span>Inquiries</span>
            {newInquiriesCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground font-mono text-sm font-bold">
                {newInquiriesCount} NEW
              </span>
            )}
          </div>
          <div className="font-mono text-2xl font-bold text-zinc-900 dark:text-white mt-1">
            {totalInquiriesCount}
          </div>
        </Link>

        <Link
          href="/admin/subscribers"
          className="col-span-2 lg:col-span-1 p-4 rounded-2xl bento-card bento-card-interactive text-left"
        >
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            Subscribers
          </div>
          <div className="font-mono text-2xl font-bold text-primary mt-1">
            {subscribersCount}
          </div>
        </Link>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-2.5 sm:max-w-lg">
        <Link
          href="/admin/projects/new"
          className="py-2.5 px-3 rounded-xl bg-primary hover:opacity-90 text-primary-foreground text-sm font-semibold text-center transition"
        >
          + New Project
        </Link>
        <Link
          href="/admin/posts/new"
          className="py-2.5 px-3 rounded-xl bento-card bento-card-interactive text-sm font-semibold text-zinc-900 dark:text-white text-center"
        >
          + New Article
        </Link>
        <a
          href="/api/admin/subscribers/export"
          download="subscribers.csv"
          className="py-2.5 px-3 rounded-xl bento-card bento-card-interactive text-sm font-semibold text-zinc-900 dark:text-white text-center"
        >
          Export CSV
        </a>
      </div>

      {/* Privacy-Friendly Site Analytics */}
      <AnalyticsCard
        stats7={stats7}
        stats30={stats30}
        leadsBySource={leadsBySource}
      />

      {/* Main Grid: Recent Inquiries & Top Articles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <div className="p-4 sm:p-5 rounded-2xl bento-card">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
              Recent Inquiries
            </h2>
            <Link
              href="/admin/inquiries"
              className="text-sm text-primary font-medium hover:underline"
            >
              View All →
            </Link>
          </div>

          <div className="divide-y divide-zinc-100 dark:divide-white/[0.06]">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-semibold text-zinc-900 dark:text-white truncate">
                      {inq.name}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-mono text-sm font-semibold ${
                        inq.status === "NEW"
                          ? "bg-primary/10 text-primary"
                          : "bg-zinc-100 dark:bg-white/[0.07] text-zinc-600 dark:text-zinc-300"
                      }`}
                    >
                      {inq.status}
                    </span>
                  </div>
                  <div className="text-sm text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                    {inq.projectType || "General"} ·{" "}
                    {inq.budget || "Not specified"}
                  </div>
                </div>

                <a
                  href={`mailto:${inq.email}?subject=Re:%20${encodeURIComponent(
                    inq.projectType || "Project Inquiry"
                  )}`}
                  className="shrink-0 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-white/[0.08] text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-white/15 transition"
                >
                  Reply
                </a>
              </div>
            ))}

            {inquiries.length === 0 && (
              <div className="py-6 text-center text-sm text-zinc-500">
                No inquiries received yet.
              </div>
            )}
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bento-card">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
              Top Articles by Views
            </h2>
            <Link
              href="/admin/posts"
              className="text-sm text-primary font-medium hover:underline"
            >
              Manage →
            </Link>
          </div>

          <div className="space-y-2.5">
            {recentPosts.map((p, idx) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-2 text-sm"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono text-sm text-primary shrink-0">
                    0{idx + 1}
                  </span>
                  <Link
                    href={`/admin/posts/${p.id}/edit`}
                    className="text-zinc-800 dark:text-zinc-200 hover:text-primary dark:hover:text-primary truncate font-medium"
                  >
                    {p.title}
                  </Link>
                </div>
                <span className="shrink-0 font-mono text-sm text-zinc-500 dark:text-zinc-400">
                  {p.views.toLocaleString()}
                </span>
              </div>
            ))}

            {recentPosts.length === 0 && (
              <div className="py-6 text-center text-sm text-zinc-500">
                No published articles yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
