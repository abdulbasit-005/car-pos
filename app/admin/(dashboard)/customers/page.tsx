import { getCustomers } from "@/lib/actions/customers";
import { CustomersView } from "@/components/admin/CustomersView";
import { PageHeader } from "@/components/admin/PageHeader";

export default async function CustomersPage() {
  const customers = await getCustomers();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customers"
        description="Customer profiles and linked vehicles"
      />
      <CustomersView
        customers={customers.map((c) => ({
          ...c,
          createdAt: c.createdAt.toISOString(),
          vehicles: c.vehicles.map((v) => ({
            ...v,
            createdAt: v.createdAt.toISOString(),
          })),
        }))}
      />
    </div>
  );
}
