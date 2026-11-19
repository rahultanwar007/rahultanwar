import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PostForm } from "../../post-form";

export const metadata = {
  title: "Edit Article | Admin",
};

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      tags: { include: { tag: true } },
    },
  });

  if (!post) {
    notFound();
  }

  const tagNames = post.tags.map(({ tag }) => tag.name);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Edit Article: {post.title}
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Update article content, tags, and search metadata.
        </p>
      </div>

      <PostForm
        postId={post.id}
        initialData={{
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          contentHtml: post.contentHtml,
          tags: tagNames,
          status: post.status as "DRAFT" | "PUBLISHED",
          seoTitle: post.seoTitle || "",
          seoDescription: post.seoDescription || "",
        }}
      />
    </div>
  );
}

