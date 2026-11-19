import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { DeletePostButton } from "./delete-button";
import { Plus, Edit3, ExternalLink, FileText, Eye } from "lucide-react";

export const metadata = {
  title: "Blog CMS | Admin",
};

export default async function AdminPostsPage() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      tags: { include: { tag: true } },
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Blog Posts & Articles
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Write, publish, and manage engineering notes and tutorials.
          </p>
        </div>

        <Link
          href="/admin/posts/new"
          className={buttonVariants({
            size: "sm",
            className: "bg-blue-600 hover:bg-blue-700 text-white shadow-sm flex items-center",
          })}
        >
          <Plus className="mr-1.5 h-4 w-4" />
          <span>New Article</span>
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 text-xs uppercase font-semibold">
              <tr>
                <th className="py-3.5 px-4 sm:px-6">Title</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Views</th>
                <th className="py-3.5 px-4">Tags</th>
                <th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-4 sm:px-6">
                    <div className="flex items-center space-x-3">
                      <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold shrink-0">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div>
                        <Link
                          href={`/admin/posts/${post.id}/edit`}
                          className="font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                        >
                          {post.title}
                        </Link>
                        <div className="text-xs text-slate-400">
                          /blog/{post.slug} • {post.readingTime}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <Badge
                      variant="outline"
                      className={`text-xs ${post.status === "PUBLISHED"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-slate-100 text-slate-600 border-slate-200"
                        }`}
                    >
                      {post.status}
                    </Badge>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-1.5 text-xs text-slate-600">
                      <Eye className="h-3.5 w-3.5 text-slate-400" />
                      <span>{post.views.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {post.tags.map(({ tag }) => (
                        <span
                          key={tag.id}
                          className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded"
                        >
                          #{tag.name}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 px-4 sm:px-6 text-right">
                    <div className="flex items-center justify-end space-x-1">
                      {post.status === "PUBLISHED" && (
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          className={buttonVariants({
                            variant: "ghost",
                            size: "xs",
                            className: "text-slate-400 hover:text-slate-700",
                          })}
                          title="View Live"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      )}
                      <Link
                        href={`/admin/posts/${post.id}/edit`}
                        className={buttonVariants({
                          variant: "ghost",
                          size: "xs",
                          className: "text-slate-400 hover:text-blue-600",
                        })}
                        title="Edit Post"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </Link>
                      <DeletePostButton id={post.id} title={post.title} />
                    </div>
                  </td>
                </tr>
              ))}

              {posts.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    No articles found. Click &quot;New Article&quot; to publish your first post.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

