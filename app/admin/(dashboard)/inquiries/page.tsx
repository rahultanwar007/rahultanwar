import { prisma } from "@/lib/prisma";
import { InquiriesList } from "./inquiries-list";

export const metadata = {
  title: "Inquiries Inbox | Admin",
};

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white">
          Inquiries Inbox
        </h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          Triage leads submitted from /contact.
        </p>
      </div>

      <InquiriesList initialInquiries={inquiries} />
    </div>
  );
}
