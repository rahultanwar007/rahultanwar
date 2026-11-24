import { Suspense } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { AdminSignOutButton } from "../sign-out-button";
import {
  AdminNavPills,
  AdminBottomDock,
} from "@/components/admin/admin-nav-pills";
import { StudioControlBar } from "@/components/site/studio-control-bar";

export const metadata = {
  title: "Headless CMS | Rahul Tanwar",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-white/20 border-t-primary" />
        </div>
      }
    >
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}

async function AdminShell({ children }: { children: React.ReactNode }) {
  const [admin, unreadCount] = await Promise.all([
    requireAdmin(),
    prisma.inquiry.count({ where: { status: "NEW" } }),
  ]);

  return (
    <div className="min-h-screen flex flex-col w-full text-zinc-900 dark:text-zinc-100">
      {/* Sticky Full-Width Studio Control Bar */}
      <StudioControlBar mode="admin" hasUnread={unreadCount > 0} />

      {/* Responsive Admin Shell: Top Bar (< md) -> Persistent 240px Sidebar (>= md) */}
      <div className="flex-1 flex flex-col md:flex-row max-w-7xl w-full mx-auto">
        <aside className="sticky top-[51px] md:static z-30 shrink-0 w-full md:w-60 bg-zinc-950 text-white md:bg-white/60 md:dark:bg-obsidian-900/60 md:text-zinc-900 md:dark:text-zinc-100 backdrop-blur-xl border-b border-white/10 md:border-b-0 md:border-r md:border-zinc-200/80 md:dark:border-white/[0.08] px-4 pt-2.5 pb-2.5 md:p-4 flex flex-col justify-between">
          <div>
            {/* Brand Header + Mobile Inline Actions */}
            <div className="flex items-center justify-between gap-2 mb-2.5 md:mb-4 md:px-2 md:py-2">
              <div className="flex items-center gap-2 md:gap-2.5 min-w-0">
                <span className="md:hidden px-1.5 py-0.5 rounded bg-primary/20 border border-primary/30 font-mono text-[10px] font-semibold text-primary shrink-0">
                  HEADLESS CMS
                </span>
                <div className="hidden md:block w-8 h-8 rounded-xl bg-gradient-to-br from-[var(--theme-primary)] to-[var(--theme-primary-end)] p-[1px] shrink-0">
                  <div className="w-full h-full rounded-[11px] bg-zinc-950 text-white font-mono text-[11px] font-bold flex items-center justify-center">
                    CMS
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="font-display text-xs font-bold tracking-tight truncate">
                    Studio Control
                  </div>
                  <div
                    className="hidden md:block font-mono text-[10px] text-primary truncate"
                    title={admin.email}
                  >
                    ● requireAdmin()
                  </div>
                </div>
              </div>

              <div className="flex md:hidden items-center gap-1.5 shrink-0">
                <Link
                  href="/"
                  className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-[11px] font-medium text-zinc-200 transition"
                >
                  Live Site ↗
                </Link>
                <AdminSignOutButton />
              </div>
            </div>

            <AdminNavPills unreadCount={unreadCount} />
          </div>

          <div className="hidden md:block space-y-2 pt-4 border-t border-zinc-200/80 dark:border-white/[0.08]">
            <Link
              href="/"
              className="w-full py-2 px-3 rounded-xl bento-card bento-card-interactive text-xs font-medium flex items-center justify-between text-zinc-800 dark:text-zinc-200"
            >
              <span>View Public Site</span>
              <span>↗</span>
            </Link>
            <AdminSignOutButton showLabel />
          </div>
        </aside>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 md:pb-8 overflow-y-auto fade-slide">
          {children}
        </main>
      </div>

      {/* Mobile Floating Dock */}
      <AdminBottomDock />
    </div>
  );
}
