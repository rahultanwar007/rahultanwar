"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { authClient, signIn } from "@/lib/auth-client";
import { toast } from "sonner";
import { Loader2, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/site/brand-logo";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [needsTwoFactor, setNeedsTwoFactor] = useState(false);
  const [useBackupCode, setUseBackupCode] = useState(false);
  const [totpCode, setTotpCode] = useState("");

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

      if ((res.data as { twoFactorRedirect?: boolean } | null)?.twoFactorRedirect) {
        setNeedsTwoFactor(true);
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

  async function handleVerifyTwoFactor(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = totpCode.trim();
    if (!cleaned) {
      toast.error("Please enter your verification code.");
      return;
    }

    setLoading(true);
    try {
      const res = useBackupCode
        ? await authClient.twoFactor.verifyBackupCode({ code: cleaned })
        : await authClient.twoFactor.verifyTotp({ code: cleaned });

      if (res.error) {
        toast.error(res.error.message || "Invalid verification code.");
        setLoading(false);
        return;
      }

      toast.success("Two-factor verification complete.");
      router.push(from);
      router.refresh();
    } catch {
      toast.error("Verification failed. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="w-full space-y-4 fade-slide">
      <div className="p-5 sm:p-6 rounded-3xl bento-card">
        <div className="mb-4">
          <BrandLogo size="sm" />
        </div>

        <div className="font-mono text-sm text-primary mb-0.5">
          /admin/login · requireAdmin()
        </div>
        <h1 className="font-display text-lg sm:text-xl font-extrabold text-zinc-900 dark:text-white mb-1">
          {needsTwoFactor ? "Two-Factor Verification" : "Admin Portal"}
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
          {needsTwoFactor
            ? useBackupCode
              ? "Enter one of your saved backup codes."
              : "Enter the 6-digit code from your authenticator app."
            : "Public sign-up disabled. Rate-limited session authentication."}
        </p>

        {needsTwoFactor ? (
          <form onSubmit={handleVerifyTwoFactor} className="space-y-3">
            <div>
              <label
                htmlFor="totp-code"
                className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1"
              >
                {useBackupCode ? "Backup Code" : "Authenticator Code"}
              </label>
              <input
                id="totp-code"
                type="text"
                inputMode={useBackupCode ? "text" : "numeric"}
                autoComplete="one-time-code"
                placeholder={useBackupCode ? "xxxx-xxxx" : "123456"}
                value={totpCode}
                onChange={(e) => setTotpCode(e.target.value)}
                required
                disabled={loading}
                className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-sm font-mono text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-primary hover:opacity-90 text-primary-foreground text-sm font-semibold shadow-lg shadow-primary/20 transition flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  <span>Verify &amp; Sign In</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={() => {
                  setUseBackupCode((prev) => !prev);
                  setTotpCode("");
                }}
                className="text-sm text-primary hover:underline"
              >
                {useBackupCode ? "Use authenticator code" : "Use a backup code"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setNeedsTwoFactor(false);
                  setTotpCode("");
                }}
                className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
              >
                Back
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1"
              >
                Admin Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="rahul@tnwr.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                autoComplete="email"
                className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1"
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
                className="w-full px-3 py-2 rounded-xl bg-zinc-50 dark:bg-obsidian-950 border border-zinc-200 dark:border-white/10 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-primary"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-primary hover:opacity-90 text-primary-foreground text-sm font-semibold shadow-lg shadow-primary/20 transition flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Verifying session...</span>
                </>
              ) : (
                <span>Sign In →</span>
              )}
            </button>
          </form>
        )}
      </div>

      <div className="text-center">
        <Link
          href="/"
          className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition"
        >
          ← Return to Public Portfolio
        </Link>
      </div>
    </div>
  );
}
