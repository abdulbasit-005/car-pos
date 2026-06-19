import { getInquiries } from "@/lib/actions/inquiries";
import { getAdminServices } from "@/lib/actions/services";
import { getBays } from "@/lib/actions/bookings";
import { LeadsTable } from "@/components/admin/LeadsTable";
import { CreateInquiryForm } from "@/components/admin/CreateInquiryForm";
import { PageHeader } from "@/components/admin/PageHeader";

export default async function LeadsPage() {
  const [inquiries, services, bays] = await Promise.all([
    getInquiries(),
    getAdminServices(),
    getBays(),
  ]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Leads"
        description="Omnichannel inquiry capture and triage"
      />
      <CreateInquiryForm />
      <LeadsTable
        inquiries={inquiries.map((i) => ({
          ...i,
          createdAt: i.createdAt.toISOString(),
        }))}
        services={services}
        bays={bays}
      />
    </div>
  );
}
