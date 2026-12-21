import { randomUUID } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { getRedisClient } from "@/lib/redis";
import { getStorage, type StorageProviderName } from "@/lib/storage";
import { recordAuditLog } from "@/lib/audit-log";

export const BACKUP_RETENTION_COUNT = 14;
export const BACKUP_HISTORY_KEY = "backups:content:history";
const BACKUP_HISTORY_TTL_SECONDS = 60 * 60 * 24 * 180; // 180 days

let memoryBackupHistory: BackupRecord[] = [];

export interface BackupRecord {
  id: string;
  key: string;
  url: string;
  provider: StorageProviderName;
  sizeBytes: number;
  tableCounts: Record<string, number>;
  createdAt: string;
  trigger: "cron" | "manual";
}

export interface ContentSnapshot {
  schemaVersion: 1;
  exportedAt: string;
  counts: Record<string, number>;
  data: {
    siteSettings: unknown[];
    projects: unknown[];
    projectImages: unknown[];
    posts: unknown[];
    tags: unknown[];
    postTags: unknown[];
    services: unknown[];
    skills: unknown[];
    experiences: unknown[];
    testimonials: unknown[];
    media: unknown[];
    inquiries: unknown[];
    subscribers: unknown[];
  };
}

/**
 * Formats a deterministic UTC timestamped filename for content snapshots.
 */
export function buildBackupFilename(date: Date = new Date()): string {
  const iso = date.toISOString().replace(/[:.]/g, "-").slice(0, 19);
  return `content-backup-${iso}Z.json`;
}

/**
 * Sorts backup records newest-first and splits them into `kept` (up to maxKeep)
 * and `expired` (candidates for storage deletion).
 */
export function trimBackupHistory(
  records: BackupRecord[],
  maxKeep: number = BACKUP_RETENTION_COUNT
): { kept: BackupRecord[]; expired: BackupRecord[] } {
  const sorted = [...records].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
  const limit = Math.max(0, maxKeep);
  return {
    kept: sorted.slice(0, limit),
    expired: sorted.slice(limit),
  };
}

export async function getBackupHistory(): Promise<BackupRecord[]> {
  const redis = await getRedisClient();
  if (redis) {
    try {
      const raw = await redis.get(BACKUP_HISTORY_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as BackupRecord[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      // fall back to memory
    }
  }
  return [...memoryBackupHistory];
}

export async function saveBackupHistory(
  records: BackupRecord[]
): Promise<void> {
  memoryBackupHistory = [...records];
  const redis = await getRedisClient();
  if (redis) {
    try {
      await redis.set(
        BACKUP_HISTORY_KEY,
        JSON.stringify(records),
        "EX",
        BACKUP_HISTORY_TTL_SECONDS
      );
    } catch {
      // keep in-memory fallback
    }
  }
}

/**
 * Exports all public/CMS content tables as a JSON snapshot.
 * Explicitly excludes auth/credential tables (User, Session, Account, TwoFactor,
 * Verification, AuditLog).
 */
export async function exportContentSnapshot(): Promise<ContentSnapshot> {
  const [
    siteSettings,
    projects,
    projectImages,
    posts,
    tags,
    postTags,
    services,
    skills,
    experiences,
    testimonials,
    media,
    inquiries,
    subscribers,
  ] = await Promise.all([
    prisma.siteSettings.findMany(),
    prisma.project.findMany({ orderBy: { createdAt: "asc" } }),
    prisma.projectImage.findMany({ orderBy: { order: "asc" } }),
    prisma.post.findMany({ orderBy: { createdAt: "asc" } }),
    prisma.tag.findMany({ orderBy: { slug: "asc" } }),
    prisma.postTag.findMany(),
    prisma.service.findMany({ orderBy: { order: "asc" } }),
    prisma.skill.findMany({ orderBy: { order: "asc" } }),
    prisma.experience.findMany({ orderBy: { order: "asc" } }),
    prisma.testimonial.findMany({ orderBy: { order: "asc" } }),
    prisma.media.findMany({ orderBy: { createdAt: "asc" } }),
    prisma.inquiry.findMany({ orderBy: { createdAt: "asc" } }),
    prisma.subscriber.findMany({ orderBy: { createdAt: "asc" } }),
  ]);

  const data = {
    siteSettings,
    projects,
    projectImages,
    posts,
    tags,
    postTags,
    services,
    skills,
    experiences,
    testimonials,
    media,
    inquiries,
    subscribers,
  };

  const counts: Record<string, number> = {
    siteSettings: siteSettings.length,
    projects: projects.length,
    projectImages: projectImages.length,
    posts: posts.length,
    tags: tags.length,
    postTags: postTags.length,
    services: services.length,
    skills: skills.length,
    experiences: experiences.length,
    testimonials: testimonials.length,
    media: media.length,
    inquiries: inquiries.length,
    subscribers: subscribers.length,
  };

  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    counts,
    data,
  };
}

export async function runContentBackup(opts: {
  trigger: "cron" | "manual";
  actor?: { id?: string | null; email?: string | null };
}): Promise<{ ok: true; record: BackupRecord; prunedCount: number }> {
  const snapshot = await exportContentSnapshot();
  const payload = Buffer.from(JSON.stringify(snapshot, null, 2), "utf8");
  const filename = buildBackupFilename(new Date(snapshot.exportedAt));

  const storage = getStorage();
  const uploadResult = await storage.upload(payload, {
    folder: "backups",
    filename,
    contentType: "application/json",
    resourceType: "raw",
  });

  const record: BackupRecord = {
    id: randomUUID(),
    key: uploadResult.key,
    url: uploadResult.url,
    provider: storage.name,
    sizeBytes: payload.byteLength,
    tableCounts: snapshot.counts,
    createdAt: snapshot.exportedAt,
    trigger: opts.trigger,
  };

  const existing = await getBackupHistory();
  const { kept, expired } = trimBackupHistory(
    [record, ...existing],
    BACKUP_RETENTION_COUNT
  );

  for (const old of expired) {
    try {
      await getStorage(old.provider).delete(old.key, { resourceType: "raw" });
    } catch (err) {
      console.warn(`[backup] Failed to prune expired backup ${old.key}:`, err);
    }
  }

  await saveBackupHistory(kept);

  await recordAuditLog({
    actorId: opts.actor?.id ?? null,
    actorEmail: opts.actor?.email ?? (opts.trigger === "cron" ? "cron@system" : null),
    action: "backup.create",
    entityType: "Backup",
    entityId: record.id,
    summary: `${opts.trigger === "cron" ? "Scheduled" : "Manual"} backup (${record.sizeBytes} bytes)`,
    metadata: {
      provider: record.provider,
      sizeBytes: record.sizeBytes,
      prunedCount: expired.length,
      trigger: opts.trigger,
      tableCounts: record.tableCounts,
    },
  });

  return {
    ok: true,
    record,
    prunedCount: expired.length,
  };
}
