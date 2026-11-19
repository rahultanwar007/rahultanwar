import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/dal";

export async function GET() {
  await requireAdmin();

  const subscribers = await prisma.subscriber.findMany({
    orderBy: { createdAt: "desc" },
  });

  const header = "id,email,subscribed,createdAt\n";
  const rows = subscribers
    .map(
      (s) =>
        `"${s.id}","${s.email}",${s.subscribed},"${s.createdAt.toISOString()}"`
    )
    .join("\n");

  const csv = header + rows;

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="subscribers.csv"',
      "Cache-Control": "no-store, max-age=0",
    },
  });
}

