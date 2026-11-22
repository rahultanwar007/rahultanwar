import { PostForm } from "../post-form";

export const metadata = {
  title: "New Article | Admin",
};

export default function NewPostPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="font-mono text-[10.5px] text-emerald-500">
          TIPTAP WYSIWYG
        </div>
        <h1 className="font-display text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white mt-0.5">
          Compose New Article
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          Draft and publish technical articles to your blog.
        </p>
      </div>

      <PostForm />
    </div>
  );
}
