import { NextRequest, NextResponse } from "next/server";
import { checkCronAuth } from "@/lib/cron-auth";
import { runContentBackup } from "@/lib/content-backup";

/**
 * Daily automated content backup endpoint.
 * Exports all content tables as JSON to the configured storage provider and
 * keeps the last 14 snapshots. Fails closed (503) if CRON_SECRET is unset.
 */
export async function GET(req: NextRequest) {
  const authStatus = checkCronAuth(req.headers.get("authorization"));
  if (authStatus === "unconfigured") {
    return NextResponse.json(
      { error: "Cron is not configured" },
      { status: 503 }
    );
  }
  if (authStatus !== "ok") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await runContentBackup({ trigger: "cron" });
    return NextResponse.json({
      ok: true,
      backup: result.record,
      prunedCount: result.prunedCount,
    });
  } catch (err) {
    console.error("[cron] Content backup failed:", err);
    return NextResponse.json(
      { error: "Content backup failed" },
      { status: 500 }
    );
  }
}
