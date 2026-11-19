import { PostForm } from "../post-form";

export const metadata = {
  title: "New Article | Admin",
};

export default function NewPostPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Create New Article
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Draft and publish technical articles to your blog.
        </p>
      </div>

      <PostForm />
    </div>
  );
}

