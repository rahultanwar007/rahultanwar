"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { Copy, Loader2, ShieldAlert, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function TwoFactorCard({
  initiallyEnabled,
}: {
  initiallyEnabled: boolean;
}) {
  const router = useRouter();
  const [enabled, setEnabled] = useState(initiallyEnabled);
  const [password, setPassword] = useState("");
  const [totpURI, setTotpURI] = useState<string | null>(null);
  const [backupCodes, setBackupCodes] = useState<string[]>([]);
  const [verifyCode, setVerifyCode] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleEnable(e: React.FormEvent) {
    e.preventDefault();
    if (!password) {
      toast.error("Enter your current password to enable 2FA.");
      return;
    }
    setBusy(true);
    try {
      const res = await authClient.twoFactor.enable({ password });
      if (res.error) {
        toast.error(res.error.message || "Could not start 2FA setup.");
        return;
      }
      const data = res.data as
        | { totpURI?: string; backupCodes?: string[] }
        | undefined;
      if (data?.totpURI) {
        setTotpURI(data.totpURI);
        setBackupCodes(data.backupCodes || []);
        setPassword("");
        toast.success("Scan or copy the authenticator URI, then verify below.");
      }
    } catch {
      toast.error("Could not enable 2FA.");
    } finally {
      setBusy(false);
    }
  }

  async function handleVerifySetup(e: React.FormEvent) {
    e.preventDefault();
    if (!verifyCode.trim()) {
      toast.error("Enter the 6-digit code from your authenticator app.");
      return;
    }
    setBusy(true);
    try {
      const res = await authClient.twoFactor.verifyTotp({
        code: verifyCode.trim(),
      });
      if (res.error) {
        toast.error(res.error.message || "Invalid verification code.");
        return;
      }
      setEnabled(true);
      setTotpURI(null);
      setVerifyCode("");
      toast.success("Two-factor authentication is now enabled.");
      router.refresh();
    } catch {
      toast.error("Verification failed.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDisable(e: React.FormEvent) {
    e.preventDefault();
    if (!password) {
      toast.error("Enter your password to disable 2FA.");
      return;
    }
    setBusy(true);
    try {
      const res = await authClient.twoFactor.disable({ password });
      if (res.error) {
        toast.error(res.error.message || "Could not disable 2FA.");
        return;
      }
      setEnabled(false);
      setPassword("");
      setBackupCodes([]);
      toast.success("Two-factor authentication disabled.");
      router.refresh();
    } catch {
      toast.error("Could not disable 2FA.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="p-5 sm:p-6 rounded-2xl bento-card space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            {enabled ? (
              <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0" />
            ) : (
              <ShieldAlert className="h-5 w-5 text-amber-500 shrink-0" />
            )}
            <h2 className="font-display text-base font-bold text-foreground">
              Two-Factor Authentication (TOTP)
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            {enabled
              ? "Active. Signing in requires your password plus a 6-digit authenticator code."
              : "Protect your admin account with an authenticator app (Google Authenticator, 1Password, Bitwarden)."}
          </p>
        </div>
      </div>

      {totpURI ? (
        <div className="space-y-4 pt-2 border-t border-border">
          <div className="space-y-2">
            <Label className="text-sm font-medium">
              1. Add this setup URI to your authenticator app
            </Label>
            <div className="flex items-center gap-2">
              <Input
                readOnly
                value={totpURI}
                className="font-mono text-sm"
                aria-label="Authenticator setup URI"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  navigator.clipboard.writeText(totpURI);
                  toast.success("Setup URI copied.");
                }}
              >
                <Copy className="h-4 w-4 mr-1.5" />
                Copy
              </Button>
            </div>
          </div>

          {backupCodes.length > 0 ? (
            <div className="space-y-2">
              <Label className="text-sm font-medium">
                2. Save these one-time backup codes somewhere safe
              </Label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 rounded-xl bg-secondary/50 border border-border font-mono text-sm">
                {backupCodes.map((code) => (
                  <span key={code}>{code}</span>
                ))}
              </div>
            </div>
          ) : null}

          <form onSubmit={handleVerifySetup} className="space-y-3">
            <div>
              <Label htmlFor="verify-totp" className="text-sm font-medium">
                3. Enter the 6-digit code to confirm
              </Label>
              <Input
                id="verify-totp"
                type="text"
                inputMode="numeric"
                placeholder="123456"
                value={verifyCode}
                onChange={(e) => setVerifyCode(e.target.value)}
                disabled={busy}
                className="mt-1.5 max-w-xs font-mono text-sm"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button type="submit" disabled={busy}>
                {busy ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-1.5" />
                ) : null}
                Confirm &amp; Activate
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={busy}
                onClick={() => {
                  setTotpURI(null);
                  setVerifyCode("");
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      ) : enabled ? (
        <form onSubmit={handleDisable} className="flex flex-wrap items-end gap-3 pt-2 border-t border-border">
          <div className="flex-1 min-w-[220px]">
            <Label htmlFor="disable-2fa-password" className="text-sm font-medium">
              Current Password (to disable 2FA)
            </Label>
            <Input
              id="disable-2fa-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={busy}
              className="mt-1.5 text-sm"
            />
          </div>
          <Button type="submit" variant="destructive" disabled={busy}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin mr-1.5" /> : null}
            Disable 2FA
          </Button>
        </form>
      ) : (
        <form onSubmit={handleEnable} className="flex flex-wrap items-end gap-3 pt-2 border-t border-border">
          <div className="flex-1 min-w-[220px]">
            <Label htmlFor="enable-2fa-password" className="text-sm font-medium">
              Current Password
            </Label>
            <Input
              id="enable-2fa-password"
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={busy}
              className="mt-1.5 text-sm"
            />
          </div>
          <Button type="submit" disabled={busy}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin mr-1.5" /> : null}
            Enable 2FA
          </Button>
        </form>
      )}
    </div>
  );
}
