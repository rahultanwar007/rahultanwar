"use client";

import { useState } from "react";
import { toggleLikeAction } from "@/lib/actions/likes";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function LikeButton({
  slug,
  initialLikes = 0,
  initialLiked = false,
}: {
  slug: string;
  initialLikes: number;
  initialLiked?: boolean;
}) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(initialLiked);
  const [animating, setAnimating] = useState(false);

  async function handleToggle() {
    const previousLiked = liked;
    const previousLikes = likes;
    const newLiked = !liked;
    const newLikes = newLiked ? likes + 1 : Math.max(0, likes - 1);

    setLiked(newLiked);
    setLikes(newLikes);
    setAnimating(true);
    setTimeout(() => setAnimating(false), 320);

    try {
      const res = await toggleLikeAction(slug);
      if (!res.success) {
        setLiked(previousLiked);
        setLikes(previousLikes);
        toast.error(res.error || "Could not record like.");
        return;
      }

      const finalLikes = res.likes ?? newLikes;
      const finalLiked = res.liked ?? newLiked;
      setLikes(finalLikes);
      setLiked(finalLiked);
      if (finalLiked) {
        toast.success("Thanks for liking this article!");
      }
    } catch {
      setLiked(previousLiked);
      setLikes(previousLikes);
      toast.error("Could not connect to server.");
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleToggle}
      aria-pressed={liked}
      aria-label={liked ? "Unlike this article" : "Like this article"}
      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 h-auto rounded-full text-sm font-semibold border transition ${
        liked
          ? "bg-rose-500/15 border-rose-500/30 text-rose-500 hover:bg-rose-500/20"
          : "bg-zinc-100 dark:bg-white/[0.06] border-transparent text-zinc-700 dark:text-zinc-200 hover:border-rose-500/30"
      }`}
    >
      <span className={animating ? "heart-pop inline-block" : ""}>
        {liked ? "♥" : "♡"}
      </span>
      <span className="font-mono">{likes}</span>
    </Button>
  );
}
