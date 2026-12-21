import { connection } from "next/server";
import { listAuditLogs } from "@/lib/audit-log";
import { getBackupHistory } from "@/lib/content-backup";
import { getStorage } from "@/lib/storage";
import { BackupCard } from "@/components/admin/backup-card";
import { AuditLogViewer } from "./audit-log-viewer";

export const metadata = {
  title: "Audit Log & Backups | Admin",
};

export default async function AdminAuditPage() {
  await connection();

  const [{ logs, migrationPending }, backups] = await Promise.all([
    listAuditLogs({ limit: 150 }),
    getBackupHistory(),
  ]);

  const activeProvider = getStorage().name;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white">
          Audit Log &amp; Backups
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
          Track admin changes, sign-ins, and automated JSON content snapshots.
        </p>
      </div>

      <BackupCard initialBackups={backups} activeProvider={activeProvider} />

      <AuditLogViewer logs={logs} migrationPending={migrationPending} />
    </div>
  );
}
