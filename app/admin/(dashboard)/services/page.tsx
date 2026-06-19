import { getAdminServices } from "@/lib/actions/services";
import { ServicesView } from "@/components/admin/ServicesView";
import { PageHeader } from "@/components/admin/PageHeader";

export default async function ServicesPage() {
  const services = await getAdminServices();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Services"
        description="Service catalog and pricing matrix"
      />
      <ServicesView services={services} />
    </div>
  );
}
