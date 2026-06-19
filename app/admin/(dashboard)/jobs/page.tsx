import { getJobs, getStaff } from "@/lib/actions/jobs";
import { JobsView } from "@/components/admin/JobsView";
import { PageHeader } from "@/components/admin/PageHeader";

export default async function JobsPage() {
  const [jobs, staff] = await Promise.all([getJobs(), getStaff()]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Jobs"
        description="Floor production tickets — Pending → In Progress → Completed → Delivered"
      />
      <JobsView
        jobs={jobs.map((j) => ({
          ...j,
          createdAt: j.createdAt.toISOString(),
          completedAt: j.completedAt?.toISOString() ?? null,
          deliveredAt: j.deliveredAt?.toISOString() ?? null,
          booking: {
            ...j.booking,
            scheduledDate: j.booking.scheduledDate.toISOString(),
          },
          payments: j.payments.map((p) => ({
            ...p,
            createdAt: p.createdAt.toISOString(),
          })),
        }))}
        staff={staff}
      />
    </div>
  );
}
