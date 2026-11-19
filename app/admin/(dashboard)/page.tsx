import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  FolderGit2,
  FileText,
  Eye,
  Mail,
  Users,
  Plus,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

export default async function AdminDashboardOverview() {
  const [
    projectsCount,
    postsCount,
    postsViewsSum,
    inquiries,
    newInquiriesCount,
    subscribersCount,
    recentPosts,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.post.count(),
    prisma.post.aggregate({ _sum: { views: true } }),
    prisma.inquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.inquiry.count({ where: { status: "NEW" } }),
    prisma.subscriber.count({ where: { subscribed: true } }),
    prisma.post.findMany({
      orderBy: { views: "desc" },
      take: 5,
      select: { id: true, title: true, slug: true, views: true, status: true },
    }),
  ]);

  const totalViews = postsViewsSum._sum.views || 0;

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Dashboard Overview
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Real-time analytics and management for your portfolio.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            href="/admin/projects/new"
            className={buttonVariants({
              size: "sm",
              className: "bg-blue-600 hover:bg-blue-700 text-white shadow-sm flex items-center",
            })}
          >
            <Plus className="mr-1.5 h-4 w-4" />
            <span>New Project</span>
          </Link>
          <Link
            href="/admin/posts/new"
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className: "border-slate-300 bg-white shadow-sm flex items-center",
            })}
          >
            <Plus className="mr-1.5 h-4 w-4" />
            <span>New Post</span>
          </Link>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs flex items-center justify-between">
              <span>Projects</span>
              <FolderGit2 className="h-4 w-4 text-slate-400" />
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-slate-900">
              {projectsCount}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Link
              href="/admin/projects"
              className="text-xs text-blue-600 hover:underline flex items-center"
            >
              <span>Manage projects</span>
              <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs flex items-center justify-between">
              <span>Articles</span>
              <FileText className="h-4 w-4 text-slate-400" />
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-slate-900">
              {postsCount}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Link
              href="/admin/posts"
              className="text-xs text-blue-600 hover:underline flex items-center"
            >
              <span>Manage posts</span>
              <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs flex items-center justify-between">
              <span>Total Views</span>
              <Eye className="h-4 w-4 text-slate-400" />
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-slate-900">
              {totalViews.toLocaleString()}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-slate-500">
              Across blog articles
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs flex items-center justify-between">
              <span>Inquiries</span>
              <Mail className="h-4 w-4 text-slate-400" />
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              {inquiries.length}
              {newInquiriesCount > 0 && (
                <Badge className="bg-rose-500 text-white text-[10px]">
                  {newInquiriesCount} new
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Link
              href="/admin/inquiries"
              className="text-xs text-blue-600 hover:underline flex items-center"
            >
              <span>Open inbox</span>
              <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </CardContent>
        </Card>

        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="pb-2">
            <CardDescription className="text-xs flex items-center justify-between">
              <span>Subscribers</span>
              <Users className="h-4 w-4 text-slate-400" />
            </CardDescription>
            <CardTitle className="text-2xl font-bold text-slate-900">
              {subscribersCount}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-slate-500">
              Active newsletter
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid: Recent Inquiries & Top Posts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recent Inquiries */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Recent Inquiries
            </h2>
            <Link
              href="/admin/inquiries"
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm divide-y divide-slate-100 overflow-hidden">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/50 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-slate-900 text-sm">
                      {inq.name}
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-[10px] ${
                        inq.status === "NEW"
                          ? "bg-rose-50 text-rose-700 border-rose-200"
                          : inq.status === "REPLIED"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-slate-100 text-slate-700 border-slate-200"
                      }`}
                    >
                      {inq.status}
                    </Badge>
                  </div>
                  <div className="text-xs text-slate-500 truncate max-w-md">
                    {inq.message}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {inq.projectType || "General"} • {inq.budget || "Not specified"}
                  </div>
                </div>

                <div className="shrink-0 flex items-center space-x-2">
                  <a
                    href={`mailto:${inq.email}?subject=Re:%20${encodeURIComponent(inq.projectType || "Project Inquiry")}`}
                    className={buttonVariants({
                      variant: "outline",
                      size: "xs",
                      className: "border-slate-200 text-xs",
                    })}
                  >
                    Reply
                  </a>
                </div>
              </div>
            ))}

            {inquiries.length === 0 && (
              <div className="p-8 text-center text-sm text-slate-500">
                No inquiries received yet.
              </div>
            )}
          </div>
        </div>

        {/* Top Articles by Views */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Top Articles
            </h2>
            <Link
              href="/admin/posts"
              className="text-xs font-semibold text-blue-600 hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm divide-y divide-slate-100 overflow-hidden">
            {recentPosts.map((post) => (
              <div
                key={post.id}
                className="p-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors"
              >
                <div className="truncate pr-4 space-y-1">
                  <Link
                    href={`/admin/posts/${post.id}/edit`}
                    className="font-medium text-slate-900 hover:text-blue-600 text-sm truncate block"
                  >
                    {post.title}
                  </Link>
                  <div className="flex items-center space-x-2 text-xs text-slate-400">
                    <Eye className="h-3 w-3" />
                    <span>{post.views.toLocaleString()} views</span>
                  </div>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  target="_blank"
                  className="text-slate-400 hover:text-slate-600"
                >
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

