"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Turnstile } from "@marsidev/react-turnstile";
import { ArrowRight, Globe, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { runHealthCheckAction } from "@/lib/actions/health-check";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { WhatsAppButton } from "@/components/site/whatsapp-button";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

export function HealthCheckForm() {
  const router = useRouter();
  const startedAtRef = useRef<number>(0);
  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const [url, setUrl] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    tone: "info" | "error" | "success";
    text: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) {
      const msg = "Please enter your website address.";
      setStatusMessage({ tone: "error", text: msg });
      toast.error(msg);
      return;
    }

    setLoading(true);
    setStatusMessage({
      tone: "info",
      text: "Checking your website, this takes about 10 seconds...",
    });
    try {
      const res = await runHealthCheckAction({
        url: trimmed,
        turnstileToken: turnstileToken || undefined,
        website: honeypot,
        startedAt: startedAtRef.current || undefined,
      });

      if (!res.success || !res.id) {
        const msg = res.error || "Could not check that website.";
        setStatusMessage({ tone: "error", text: msg });
        toast.error(msg);
        setLoading(false);
        return;
      }

      setStatusMessage({
        tone: "success",
        text: "Report ready! Opening results...",
      });
      toast.success("Report ready!");
      router.push(`/check/${res.id}`);
    } catch {
      const msg = "Something went wrong. Please try again.";
      setStatusMessage({ tone: "error", text: msg });
      toast.error(msg);
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="check-website-trap">Website</label>
          <input
            id="check-website-trap"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div>
          <Label
            htmlFor="health-check-url"
            className="block text-sm font-medium text-foreground/90 mb-1.5"
          >
            Your website address
          </Label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Globe
                className="h-4 w-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <Input
                id="health-check-url"
                type="text"
                inputMode="url"
                placeholder="yourbusiness.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                disabled={loading}
                required
                className="h-11 pl-10 pr-4 rounded-xl bg-background border-border text-sm text-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="h-11 px-5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-95 transition inline-flex items-center justify-center gap-2 shrink-0 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Checking (about 10s)...</span>
                </>
              ) : (
                <>
                  <span>Check my website</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </div>
        </div>

        {TURNSTILE_SITE_KEY ? (
          <div className="pt-1">
            <Turnstile
              siteKey={TURNSTILE_SITE_KEY}
              onSuccess={(token) => setTurnstileToken(token)}
              onExpire={() => setTurnstileToken("")}
              onError={() => setTurnstileToken("")}
            />
          </div>
        ) : null}

        <div role="status" aria-live="polite" aria-atomic="true">
          {statusMessage ? (
            <p
              className={`text-sm font-medium ${
                statusMessage.tone === "error"
                  ? "text-destructive"
                  : "text-muted-foreground"
              }`}
            >
              {statusMessage.text}
            </p>
          ) : null}
        </div>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border/70">
        <p className="text-sm text-muted-foreground">
          Don&apos;t have a website yet? We&apos;ll help you start from scratch.
        </p>
        <WhatsAppButton
          variant="secondary"
          size="sm"
          label="Ask on WhatsApp"
          message="Hi, I don't have a website yet and want to get started for my business."
          className="h-auto py-2 px-3.5 rounded-xl"
        />
      </div>
    </div>
  );
}
