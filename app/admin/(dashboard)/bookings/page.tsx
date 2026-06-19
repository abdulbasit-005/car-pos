import { getBookings, getBays, getAvailableDates } from "@/lib/actions/bookings";
import { getCustomers } from "@/lib/actions/customers";
import { getAdminServices } from "@/lib/actions/services";
import { getCapacitySettings } from "@/lib/actions/dashboard";
import { BookingsView } from "@/components/admin/BookingsView";
import { PageHeader } from "@/components/admin/PageHeader";

export default async function BookingsPage() {
  const today = new Date();
  const [bookings, customers, services, bays, availability, capacity] =
    await Promise.all([
      getBookings(),
      getCustomers(),
      getAdminServices(),
      getBays(),
      getAvailableDates(today, 14),
      getCapacitySettings(),
    ]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Bookings"
        description={`Capacity-constrained scheduling — max ${capacity?.maxVehiclesPerDay ?? 6} vehicles per day`}
      />
      <BookingsView
        bookings={bookings.map((b) => ({
          ...b,
          scheduledDate: b.scheduledDate.toISOString(),
          createdAt: b.createdAt.toISOString(),
        }))}
        customers={customers.map((c) => ({
          id: c.id,
          name: c.name,
          phone: c.phone,
          vehicles: c.vehicles,
        }))}
        services={services}
        bays={bays}
        availability={availability}
      />
    </div>
  );
}
