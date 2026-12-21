"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderGit2,
  FileText,
  Layers,
  Image as ImageIcon,
  Inbox,
  Users,
  Settings,
  ShieldCheck,
} from "lucide-react";

const DOCK_TABS = [
  { href: "/admin", label: "Overview", exact: true, Icon: LayoutDashboard },
  { href: "/admin/projects", label: "Projects", exact: false, Icon: FolderGit2 },
  { href: "/admin/posts", label: "Posts", exact: false, Icon: FileText },
  { href: "/admin/content", label: "Content", exact: false, Icon: Layers },
  { href: "/admin/settings", label: "Settings", exact: false, Icon: Settings },
];

function buildAdminTabs(unreadCount: number) {
  return [
    { href: "/admin", label: "Overview", exact: true, Icon: LayoutDashboard },
    { href: "/admin/projects", label: "Projects", exact: false, Icon: FolderGit2 },
    { href: "/admin/posts", label: "Blog CMS", exact: false, Icon: FileText },
    { href: "/admin/content", label: "Content", exact: false, Icon: Layers },
    { href: "/admin/media", label: "Media", exact: false, Icon: ImageIcon },
    {
      href: "/admin/inquiries",
      label: unreadCount > 0 ? `Inbox (${unreadCount})` : "Inbox",
      exact: false,
      Icon: Inbox,
    },
    { href: "/admin/subscribers", label: "Subscribers", exact: false, Icon: Users },
    { href: "/admin/audit", label: "Audit & Backups", exact: false, Icon: ShieldCheck },
    { href: "/admin/settings", label: "Settings", exact: false, Icon: Settings },
  ];
}

export function AdminNavPills({ unreadCount }: { unreadCount: number }) {
  const pathname = usePathname() || "/admin";
  const tabs = buildAdminTabs(unreadCount);

  return (
    <nav
      aria-label="Admin Navigation"
      className="flex items-center gap-1.5 overflow-x-auto no-scrollbar md:flex-col md:items-stretch md:gap-0 md:space-y-1 md:overflow-visible"
    >
      {tabs.map(({ href, label, exact, Icon }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`shrink-0 flex items-center gap-2.5 px-2.5 py-1.5 md:px-3 md:py-2 rounded-lg md:rounded-xl text-sm font-medium transition ${active
              ? "bg-white text-zinc-950 md:bg-primary md:text-white shadow-xs font-semibold"
              : "text-zinc-400 hover:text-white hover:bg-white/5 md:text-zinc-600 md:dark:text-zinc-400 md:hover:bg-zinc-100 md:dark:hover:bg-white/[0.05] md:hover:text-zinc-900 md:dark:hover:text-white"
              }`}
          >
            <Icon className="hidden md:block w-4 h-4 shrink-0" />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminBottomDock() {
  const pathname = usePathname() || "/admin";

  return (
    <div className="md:hidden fixed bottom-2.5 inset-x-3.5 z-30 pointer-events-none flex justify-center">
      <div
        role="toolbar"
        aria-label="Admin quick navigation"
        className="pointer-events-auto w-full max-w-[380px] px-1.5 py-1.5 rounded-2xl bg-white/85 dark:bg-obsidian-900/85 backdrop-blur-xl border border-zinc-200/90 dark:border-white/10 shadow-2xl flex items-center justify-between"
      >
        {DOCK_TABS.map(({ href, label, exact, Icon }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex-1 py-1.5 rounded-xl flex flex-col items-center justify-center gap-0.5 transition ${active
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="text-sm font-medium tracking-tight">
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
