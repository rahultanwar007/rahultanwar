"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "@/lib/auth-client";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter both email and password.");
      return;
    }

    setLoading(true);

    try {
      const res = await signIn.email({
        email,
        password,
      });

      if (res.error) {
        toast.error(
          res.error.message || "Invalid credentials. Please try again."
        );
        setLoading(false);
        return;
      }

      toast.success("Session verified via requireAdmin()");
      router.push(from);
      router.refresh();
    } catch {
      toast.error("An unexpected error occurred during sign in.");
      setLoading(false);
    }
  }

  return (
    <div className="w-full space-y-4 fade-slide">
      <div className="p-5 sm:p-6 rounded-3xl bento-card">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-emerald-500 p-[1px] mb-4">
          <div className="w-full h-full rounded-[15px] bg-zinc-950 text-white font-mono text-xs font-bold flex items-center justify-center">
            CMS
          </div>
        </div>

        <div className="font-mono text-[10px] text-indigo-500 dark:text-indigo-400 mb-0.5">
          /admin/login · requireAdmin()
        </div>
        <h1 className="font-display text-lg sm:text-xl font-extrabold text-zinc-900 dark:text-white mb-1">
          Admin Portal
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4">
          Public sign-up disabled. Rate-limited session authentication.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label
              htmlFor="email"
              className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
            >
              Admin Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="tanwar.rahul95@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
              autoComplete="email"
              className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-300 mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
              autoComplete="current-password"
              className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-500/25 transition flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Verifying session...</span>
              </>
            ) : (
              <span>Sign In →</span>
            )}
          </button>
        </form>
      </div>

      <div className="text-center">
        <Link
          href="/"
          className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition"
        >
          ← Return to Public Portfolio
        </Link>
      </div>
    </div>
  );
}
