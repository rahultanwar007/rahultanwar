import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";
import { sanitizeAuditMetadata } from "@/lib/audit-log";
import {
  buildDeviceFingerprint,
  hasSeenLoginFingerprint,
  markLoginFingerprintSeen,
  sendLoginAlertEmail,
  summarizeUserAgent,
} from "@/lib/login-alerts";
import {
  BACKUP_RETENTION_COUNT,
  buildBackupFilename,
  trimBackupHistory,
  type BackupRecord,
} from "@/lib/content-backup";
import { GET as backupCronGet } from "@/app/api/cron/backup/route";

describe("Phase D4 — Audit Log, Login Alerts & Content Backups", () => {
  const originalCronSecret = process.env.CRON_SECRET;

  beforeEach(() => {
    delete process.env.CRON_SECRET;
  });

  afterEach(() => {
    if (originalCronSecret !== undefined) {
      process.env.CRON_SECRET = originalCronSecret;
    } else {
      delete process.env.CRON_SECRET;
    }
  });

  it("sanitizeAuditMetadata redacts sensitive keys and preserves safe fields", () => {
    const cleaned = sanitizeAuditMetadata({
      slug: "my-project",
      password: "secret-password",
      apiKey: "re_12345",
      backupCodes: ["1111", "2222"],
      nested: {
        token: "abc",
        status: "PUBLISHED",
      },
    });

    expect(cleaned).toEqual({
      slug: "my-project",
      password: "[REDACTED]",
      apiKey: "[REDACTED]",
      backupCodes: "[REDACTED]",
      nested: {
        token: "[REDACTED]",
        status: "PUBLISHED",
      },
    });
    expect(sanitizeAuditMetadata(null)).toBeNull();
    expect(sanitizeAuditMetadata({})).toBeNull();
  });

  it("summarizeUserAgent formats common browsers and OSes", () => {
    expect(
      summarizeUserAgent(
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
      )
    ).toBe("Chrome on macOS");

    expect(
      summarizeUserAgent(
        "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"
      )
    ).toBe("Safari on iOS");

    expect(
      summarizeUserAgent(
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:132.0) Gecko/20100101 Firefox/132.0"
      )
    ).toBe("Firefox on Windows");

    expect(summarizeUserAgent(null)).toBe("Unknown device");
    expect(summarizeUserAgent("")).toBe("Unknown device");
  });

  it("buildDeviceFingerprint is deterministic and sensitive to IP hash or UA", () => {
    const fp1 = buildDeviceFingerprint("hash-a", "Chrome/131");
    const fp2 = buildDeviceFingerprint("hash-a", "Chrome/131");
    const fp3 = buildDeviceFingerprint("hash-b", "Chrome/131");
    const fp4 = buildDeviceFingerprint("hash-a", "Firefox/132");

    expect(fp1).toHaveLength(64);
    expect(fp1).toBe(fp2);
    expect(fp1).not.toBe(fp3);
    expect(fp1).not.toBe(fp4);
  });

  it("tracks seen login fingerprints per user", async () => {
    const userId = `test-user-${Date.now()}`;
    const fp = buildDeviceFingerprint("hash-x", "Chrome/131");

    expect(await hasSeenLoginFingerprint(userId, fp)).toBe(false);
    await markLoginFingerprintSeen(userId, fp);
    expect(await hasSeenLoginFingerprint(userId, fp)).toBe(true);
  });

  it("sendLoginAlertEmail skips gracefully when RESEND_API_KEY is unset", async () => {
    const result = await sendLoginAlertEmail({
      resendApiKey: "",
      email: "admin@example.com",
      deviceLabel: "Chrome on macOS",
      ipHashPrefix: "abcdef123456",
      signedInAtIso: "2026-12-21T08:00:00.000Z",
    });

    expect(result).toEqual({ ok: false, skipped: true });
  });

  it("buildBackupFilename produces a deterministic UTC JSON filename", () => {
    const name = buildBackupFilename(new Date("2026-12-21T08:15:30.000Z"));
    expect(name).toBe("content-backup-2026-12-21T08-15-30Z.json");
  });

  it("trimBackupHistory keeps the 14 newest records and marks older ones expired", () => {
    const records: BackupRecord[] = Array.from({ length: 18 }, (_, idx) => {
      const day = String(idx + 1).padStart(2, "0");
      return {
        id: `id-${idx + 1}`,
        key: `backups/content-backup-2026-12-${day}.json`,
        url: `https://example.com/${day}.json`,
        provider: "cloudinary",
        sizeBytes: 1024,
        tableCounts: { projects: 3 },
        createdAt: `2026-12-${day}T00:00:00.000Z`,
        trigger: "cron",
      };
    });

    const { kept, expired } = trimBackupHistory(records, BACKUP_RETENTION_COUNT);
    expect(kept).toHaveLength(14);
    expect(expired).toHaveLength(4);
    expect(kept[0].id).toBe("id-18");
    expect(kept[13].id).toBe("id-5");
    expect(expired.map((e) => e.id)).toEqual(["id-4", "id-3", "id-2", "id-1"]);
  });

  it("GET /api/cron/backup fails closed (503) when CRON_SECRET is unset and 401 on bad token", async () => {
    const reqUnconfigured = new NextRequest("http://localhost:3000/api/cron/backup");
    const res503 = await backupCronGet(reqUnconfigured);
    expect(res503.status).toBe(503);

    process.env.CRON_SECRET = "super-secret-cron-token-123456";
    const reqUnauthorized = new NextRequest("http://localhost:3000/api/cron/backup", {
      headers: { authorization: "Bearer wrong-token" },
    });
    const res401 = await backupCronGet(reqUnauthorized);
    expect(res401.status).toBe(401);
  });
});
