"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { toggleLikeAction } from "@/lib/actions/likes";
import { toast } from "sonner";

function getVisitorId(): string {
  if (typeof window === "undefined") return "";
  let stored = localStorage.getItem("portfolio_visitor_id");
  if (!stored) {
    stored = "visitor_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem("portfolio_visitor_id", stored);
  }
  return stored;
}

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
    const visitorId = getVisitorId();
    if (!visitorId) return;

    // Optimistic UI update
    const previousLiked = liked;
    const previousLikes = likes;
    const newLiked = !liked;
    const newLikes = newLiked ? likes + 1 : Math.max(0, likes - 1);

    setLiked(newLiked);
    setLikes(newLikes);
    setAnimating(true);
    setTimeout(() => setAnimating(false), 300);

    try {
      const res = await toggleLikeAction(slug, visitorId);
      if (!res.success) {
        // Rollback
        setLiked(previousLiked);
        setLikes(previousLikes);
        toast.error(res.error || "Could not record like.");
        return;
      }

      setLikes(res.likes ?? newLikes);
      setLiked(res.liked ?? newLiked);
    } catch {
      setLiked(previousLiked);
      setLikes(previousLikes);
      toast.error("Could not connect to server.");
    }
  }

  return (
    <button
      onClick={handleToggle}
      className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full border text-sm font-medium transition-all ${
        liked
          ? "border-rose-200 bg-rose-50 text-rose-600 shadow-sm"
          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
      }`}
      aria-label={liked ? "Unlike this post" : "Like this post"}
    >
      <Heart
        className={`h-4 w-4 transition-transform ${
          animating ? "scale-125" : "scale-100"
        } ${liked ? "fill-rose-500 text-rose-500" : "text-slate-400"}`}
      />
      <span>{likes}</span>
      <span className="text-xs text-slate-400 font-normal">
        {likes === 1 ? "like" : "likes"}
      </span>
    </button>
  );
}
