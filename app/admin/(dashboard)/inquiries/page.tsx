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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Inquiries Inbox
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Review incoming messages, manage prospect status, and reply directly.
        </p>
      </div>

      <InquiriesList initialInquiries={inquiries} />
    </div>
  );
}

