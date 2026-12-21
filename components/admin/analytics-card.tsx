"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { AnalyticsSummary } from "@/lib/analytics";
import type { LeadSource } from "@/lib/leads";

export interface LeadSourceCount {
  source: LeadSource;
  label: string;
  count: number;
  warmCount: number;
}

interface AnalyticsCardProps {
  stats7: AnalyticsSummary;
  stats30: AnalyticsSummary;
  leadsBySource: LeadSourceCount[];
}

export function AnalyticsCard({
  stats7,
  stats30,
  leadsBySource,
}: AnalyticsCardProps) {
  const [range, setRange] = useState<7 | 30>(7);
  const summary = range === 7 ? stats7 : stats30;

  const clickRate =
    summary.totalViews > 0
      ? ((summary.totalWhatsappClicks / summary.totalViews) * 100).toFixed(1)
      : "0.0";

  const totalDeviceHits =
    summary.devices.mobile + summary.devices.tablet + summary.devices.desktop;

  const totalPipelineLeads = leadsBySource.reduce(
    (sum, item) => sum + item.count,
    0
  );

  return (
    <section
      aria-label="Site analytics"
      className="p-4 sm:p-5 rounded-2xl bento-card space-y-5"
    >
      {/* Header & Range Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-bold text-zinc-900 dark:text-white">
            Site Analytics (Cookie-Free)
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            First-party traffic &amp; WhatsApp engagement ·{" "}
            {summary.storageMode === "redis" ? "Redis 90d TTL" : "Memory fallback"}
          </p>
        </div>

        <div
          role="group"
          aria-label="Analytics date range"
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-white/[0.06] self-start sm:self-auto"
        >
          <button
            type="button"
            aria-pressed={range === 7}
            onClick={() => setRange(7)}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition ${
              range === 7
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
            }`}
          >
            7 days
          </button>
          <button
            type="button"
            aria-pressed={range === 30}
            onClick={() => setRange(30)}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition ${
              range === 30
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
            }`}
          >
            30 days
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/70 dark:border-white/[0.06]">
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            Pageviews
          </div>
          <div className="font-mono text-2xl font-bold text-zinc-900 dark:text-white mt-1">
            {summary.totalViews.toLocaleString()}
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/70 dark:border-white/[0.06]">
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            Unique Visitors
          </div>
          <div className="font-mono text-2xl font-bold text-zinc-900 dark:text-white mt-1">
            {summary.totalUniques.toLocaleString()}
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/70 dark:border-white/[0.06]">
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            WhatsApp Clicks
          </div>
          <div className="font-mono text-2xl font-bold text-primary mt-1">
            {summary.totalWhatsappClicks.toLocaleString()}
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/70 dark:border-white/[0.06]">
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            WA Click Rate
          </div>
          <div className="font-mono text-2xl font-bold text-zinc-900 dark:text-white mt-1">
            {clickRate}%
          </div>
        </div>
      </div>

      {/* Daily Views & WhatsApp Clicks Chart */}
      <div className="p-4 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/70 dark:border-white/[0.06]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
            Daily Views &amp; WhatsApp Clicks ({range}d)
          </h3>
          <div className="flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-300">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block w-2.5 h-2.5 rounded-sm bg-primary"
                aria-hidden="true"
              />
              Views
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block w-2.5 h-2.5 rounded-sm bg-emerald-600"
                aria-hidden="true"
              />
              WhatsApp
            </span>
          </div>
        </div>

        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={summary.daily}
              margin={{ top: 6, right: 8, left: -16, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="rgba(161,161,170,0.22)"
              />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 12, fill: "#71717a" }}
                tickLine={false}
                axisLine={false}
                interval={range === 30 ? 4 : 0}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 12, fill: "#71717a" }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(24, 24, 27, 0.94)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "10px",
                  color: "#f4f4f5",
                  fontSize: "13px",
                }}
              />
              <Bar
                dataKey="views"
                name="Views"
                fill="var(--theme-primary, #c2613b)"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="whatsappClicks"
                name="WhatsApp Clicks"
                fill="#059669"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Breakdown Grid: Top Pages, Referrers + Devices, WhatsApp + Leads by Source */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Top Pages */}
        <div className="p-4 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/70 dark:border-white/[0.06] space-y-3">
          <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
            Top Pages
          </h3>
          {summary.topPages.length === 0 ? (
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              No pageviews recorded in this window yet.
            </p>
          ) : (
            <ul className="space-y-2">
              {summary.topPages.map((page) => (
                <li
                  key={page.path}
                  className="flex items-center justify-between gap-2 text-sm"
                >
                  <span className="font-mono text-zinc-800 dark:text-zinc-200 truncate">
                    {page.path}
                  </span>
                  <span className="shrink-0 font-mono text-zinc-600 dark:text-zinc-400">
                    {page.views.toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Top Referrers & Devices */}
        <div className="p-4 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/70 dark:border-white/[0.06] space-y-4">
          <div className="space-y-2.5">
            <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
              Top Referrers
            </h3>
            {summary.topReferrers.length === 0 ? (
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Direct traffic only so far.
              </p>
            ) : (
              <ul className="space-y-2">
                {summary.topReferrers.map((ref) => (
                  <li
                    key={ref.host}
                    className="flex items-center justify-between gap-2 text-sm"
                  >
                    <span className="text-zinc-800 dark:text-zinc-200 truncate">
                      {ref.host}
                    </span>
                    <span className="shrink-0 font-mono text-zinc-600 dark:text-zinc-400">
                      {ref.views.toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="pt-3 border-t border-zinc-200/70 dark:border-white/[0.06] space-y-2">
            <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
              Devices
            </h3>
            <div className="grid grid-cols-3 gap-2 text-sm">
              {(["mobile", "desktop", "tablet"] as const).map((kind) => {
                const count = summary.devices[kind];
                const pct =
                  totalDeviceHits > 0
                    ? Math.round((count / totalDeviceHits) * 100)
                    : 0;
                return (
                  <div
                    key={kind}
                    className="p-2 rounded-lg bg-white/70 dark:bg-white/[0.04]"
                  >
                    <div className="capitalize text-zinc-500 dark:text-zinc-400">
                      {kind}
                    </div>
                    <div className="font-mono font-semibold text-zinc-900 dark:text-white">
                      {pct}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* WhatsApp Clicks per Page & Leads by Source */}
        <div className="p-4 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/70 dark:border-white/[0.06] space-y-4">
          <div className="space-y-2.5">
            <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
              WhatsApp Clicks by Page
            </h3>
            {summary.whatsappByPage.length === 0 ? (
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                No WhatsApp clicks recorded yet.
              </p>
            ) : (
              <ul className="space-y-2">
                {summary.whatsappByPage.map((item) => (
                  <li
                    key={item.path}
                    className="flex items-center justify-between gap-2 text-sm"
                  >
                    <span className="font-mono text-zinc-800 dark:text-zinc-200 truncate">
                      {item.path}
                    </span>
                    <span className="shrink-0 font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                      {item.clicks.toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="pt-3 border-t border-zinc-200/70 dark:border-white/[0.06] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                Leads by Source ({totalPipelineLeads})
              </h3>
              <Link
                href="/admin/inquiries"
                className="text-sm text-primary font-medium hover:underline"
              >
                Pipeline →
              </Link>
            </div>
            <ul className="space-y-2">
              {leadsBySource.map((item) => (
                <li
                  key={item.source}
                  className="flex items-center justify-between gap-2 text-sm"
                >
                  <span className="text-zinc-800 dark:text-zinc-200">
                    {item.label}
                  </span>
                  <span className="font-mono text-zinc-600 dark:text-zinc-300">
                    {item.count}
                    {item.warmCount > 0 ? ` (+${item.warmCount} warm)` : ""}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
