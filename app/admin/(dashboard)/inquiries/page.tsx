import { prisma } from "@/lib/prisma";
import { getRecentHealthCheckLeads } from "@/lib/health-check/store";
import { getRecentConfiguratorLeads } from "@/lib/configurator-leads";
import { parseReplyTemplates } from "@/lib/leads";
import { InquiriesList } from "./inquiries-list";

export const metadata = {
  title: "Leads Pipeline | Admin",
};

export default async function AdminInquiriesPage() {
  const [inquiries, healthLeads, configuratorLeads, settings] =
    await Promise.all([
      prisma.inquiry.findMany({
        orderBy: { createdAt: "desc" },
      }),
      getRecentHealthCheckLeads(20),
      getRecentConfiguratorLeads(20),
      prisma.siteSettings
        .findUnique({
          where: { id: "singleton" },
          select: { replyTemplates: true },
        })
        .catch(() => null),
    ]);

  const initialTemplates = parseReplyTemplates(settings?.replyTemplates);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-xl sm:text-2xl font-extrabold text-foreground">
          Leads Pipeline
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Track inquiries from New to Won, filter by source, and reply on
          WhatsApp with saved templates.
        </p>
      </div>

      <InquiriesList
        initialInquiries={inquiries}
        initialTemplates={initialTemplates}
        healthLeads={healthLeads}
        configuratorLeads={configuratorLeads}
      />
    </div>
  );
}
