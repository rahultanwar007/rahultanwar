import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatDateTimeLocalInput } from "@/lib/blog-scheduling";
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
        <div className="font-mono text-sm text-primary">
          TIPTAP WYSIWYG
        </div>
        <h1 className="font-display text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white mt-0.5">
          Edit Article: {post.title}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
          Update article content, schedule, tags, and search metadata.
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
          publishedAt: formatDateTimeLocalInput(post.publishedAt),
          seoTitle: post.seoTitle || "",
          seoDescription: post.seoDescription || "",
        }}
      />
    </div>
  );
}
