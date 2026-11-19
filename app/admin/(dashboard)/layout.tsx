import { Suspense } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/dal";
import { AdminSignOutButton } from "../sign-out-button";
import { Badge } from "@/components/ui/badge";
import {
  LayoutDashboard,
  FolderGit2,
  FileText,
  Image as ImageIcon,
  Mail,
  Settings,
  Layers,
  Users,
  ExternalLink,
} from "lucide-react";

export const metadata = {
  title: "Admin Dashboard | Rahul Tanwar",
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
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900" />
        </div>
      }
    >
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}

async function AdminShell({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();

  const navItems = [
    { label: "Overview", href: "/admin", icon: LayoutDashboard },
    { label: "Projects", href: "/admin/projects", icon: FolderGit2 },
    { label: "Blog Posts", href: "/admin/posts", icon: FileText },
    { label: "Content", href: "/admin/content", icon: Layers },
    { label: "Media Library", href: "/admin/media", icon: ImageIcon },
    { label: "Inquiries", href: "/admin/inquiries", icon: Mail },
    { label: "Subscribers", href: "/admin/subscribers", icon: Users },
    { label: "Site Settings", href: "/admin/settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col justify-between shrink-0">
        <div>
          {/* Brand */}
          <div className="h-16 flex items-center px-6 border-b border-slate-800 justify-between">
            <Link href="/admin" className="flex items-center space-x-2">
              <div className="h-7 w-7 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                RT
              </div>
              <span className="font-bold text-white text-sm">Portfolio CMS</span>
            </Link>
            <Badge variant="outline" className="text-[10px] bg-slate-800 text-slate-300 border-slate-700">
              {admin.role}
            </Badge>
          </div>

          {/* Nav Items */}
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors"
                >
                  <Icon className="h-4 w-4 text-slate-400" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800 space-y-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center space-x-2 px-3 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>View Public Site</span>
          </Link>

          <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between">
            <div className="truncate pr-2">
              <div className="text-xs font-semibold text-white truncate">
                {admin.name}
              </div>
              <div className="text-[10px] text-slate-400 truncate">
                {admin.email}
              </div>
            </div>
            <AdminSignOutButton />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <div className="p-6 md:p-10 max-w-6xl mx-auto w-full space-y-8">
          {children}
        </div>
      </main>
    </div>
  );
}

