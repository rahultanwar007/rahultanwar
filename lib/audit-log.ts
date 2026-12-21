import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getClientIp, hashIp } from "@/lib/request-ip";
import {
  formatAuditActionLabel,
  type AuditLogEntry,
} from "@/lib/audit-log-shared";

export { formatAuditActionLabel, type AuditLogEntry };

export interface RecordAuditLogInput {
  actorId?: string | null;
  actorEmail?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  summary?: string | null;
  ipHash?: string | null;
  metadata?: Record<string, unknown> | null;
}

const SENSITIVE_KEY_PATTERN =
  /password|secret|token|apikey|api_key|backupcodes|authorization|cookie/i;

function sanitizeValue(value: unknown, depth = 0): unknown {
  if (depth > 4) return "[truncated]";
  if (value === null || value === undefined) return value;
  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return value;
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  if (Array.isArray(value)) {
    return value.slice(0, 50).map((item) => sanitizeValue(item, depth + 1));
  }
  if (typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      if (SENSITIVE_KEY_PATTERN.test(key)) {
        out[key] = "[REDACTED]";
      } else if (val !== undefined) {
        out[key] = sanitizeValue(val, depth + 1);
      }
    }
    return out;
  }
  return String(value);
}

/**
 * Strips or redacts sensitive keys from audit log metadata so secrets,
 * passwords, tokens, and backup codes are never persisted.
 */
export function sanitizeAuditMetadata(
  meta?: Record<string, unknown> | null
): Record<string, unknown> | null {
  if (!meta || typeof meta !== "object" || Array.isArray(meta)) {
    return null;
  }
  const cleaned = sanitizeValue(meta, 0);
  if (!cleaned || typeof cleaned !== "object" || Array.isArray(cleaned)) {
    return null;
  }
  const keys = Object.keys(cleaned as Record<string, unknown>);
  return keys.length > 0 ? (cleaned as Record<string, unknown>) : null;
}

/**
 * Persists an admin audit log entry. Never throws so transient DB issues
 * or pending migrations do not block admin actions or sign-ins.
 */
export async function recordAuditLog(
  input: RecordAuditLogInput
): Promise<void> {
  try {
    const resolvedIpHash = input.ipHash ?? hashIp(await getClientIp());
    const cleanMeta = sanitizeAuditMetadata(input.metadata);

    await prisma.auditLog.create({
      data: {
        actorId: input.actorId ?? null,
        actorEmail: input.actorEmail ?? null,
        action: input.action,
        entityType: input.entityType,
        entityId: input.entityId ?? null,
        summary: input.summary ?? null,
        ipHash: resolvedIpHash,
        metadata: cleanMeta
          ? (cleanMeta as Prisma.InputJsonValue)
          : Prisma.JsonNull,
      },
    });
  } catch (err) {
    console.warn("[audit-log] Failed to record audit entry:", err);
  }
}

function isMissingAuditTableError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const code = (err as { code?: string }).code;
  if (code === "P2021") return true;
  const message = String((err as { message?: string }).message || "");
  return (
    message.includes("audit_logs") &&
    (message.includes("does not exist") || message.includes("no such table"))
  );
}

/**
 * Lists recent audit log entries for the admin viewer, handling pending
 * migrations gracefully.
 */
export async function listAuditLogs(opts?: {
  limit?: number;
  entityType?: string;
  search?: string;
}): Promise<{ logs: AuditLogEntry[]; migrationPending: boolean }> {
  const take = Math.min(Math.max(opts?.limit ?? 150, 1), 200);
  const where: Prisma.AuditLogWhereInput = {};

  if (opts?.entityType && opts.entityType !== "All") {
    where.entityType = opts.entityType;
  }

  const query = opts?.search?.trim();
  if (query) {
    where.OR = [
      { action: { contains: query, mode: "insensitive" } },
      { summary: { contains: query, mode: "insensitive" } },
      { actorEmail: { contains: query, mode: "insensitive" } },
      { entityId: { contains: query, mode: "insensitive" } },
    ];
  }

  try {
    const rows = await prisma.auditLog.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take,
    });

    return {
      logs: rows.map((row) => ({
        id: row.id,
        actorId: row.actorId,
        actorEmail: row.actorEmail,
        action: row.action,
        entityType: row.entityType,
        entityId: row.entityId,
        summary: row.summary,
        ipHash: row.ipHash,
        metadata:
          row.metadata &&
          typeof row.metadata === "object" &&
          !Array.isArray(row.metadata)
            ? (row.metadata as Record<string, unknown>)
            : null,
        createdAt: row.createdAt,
      })),
      migrationPending: false,
    };
  } catch (err) {
    if (isMissingAuditTableError(err)) {
      return { logs: [], migrationPending: true };
    }
    console.warn("[audit-log] Failed to list audit logs:", err);
    return { logs: [], migrationPending: false };
  }
}


