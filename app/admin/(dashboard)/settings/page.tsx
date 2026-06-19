import { getCapacitySettings } from "@/lib/actions/dashboard";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { PageHeader } from "@/components/admin/PageHeader";

export default async function SettingsPage() {
  const capacity = await getCapacitySettings();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Workshop capacity and operational controls"
      />
      <SettingsForm maxVehiclesPerDay={capacity?.maxVehiclesPerDay ?? 6} />
    </div>
  );
}
