import {
  DollarSign,
  Calendar,
  Wrench,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { format } from "date-fns";
import { getDashboardStats } from "@/lib/actions/dashboard";
import { StatCard } from "@/components/admin/StatCard";
import { PageHeader } from "@/components/admin/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InquiryStatusBadge, JobStatusBadge } from "@/components/admin/StatusBadges";
import { getJobs } from "@/lib/actions/jobs";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { JOB_STATUS_LABELS } from "@/lib/constants";

export default async function AdminDashboardPage() {
  const [stats, jobs] = await Promise.all([
    getDashboardStats(),
    getJobs(),
  ]);

  const activeJobs = jobs.filter(
    (j) => j.status === "PENDING" || j.status === "IN_PROGRESS"
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description={`Overview for ${format(new Date(), "EEEE, MMMM d, yyyy")}`}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Daily Sales"
          value={`$${stats.dailySales.toFixed(0)}`}
          subtitle="Payments + deposits today"
          icon={DollarSign}
        />
        <StatCard
          title="Today's Bookings"
          value={stats.todayBookings}
          subtitle="Scheduled intakes"
          icon={Calendar}
        />
        <StatCard
          title="Active Jobs"
          value={stats.activeJobs}
          subtitle={`${stats.pendingJobs} pending`}
          icon={Wrench}
        />
        <StatCard
          title="Unpaid Jobs"
          value={stats.unpaidJobs}
          subtitle="Awaiting payment"
          icon={AlertCircle}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Active Floor Jobs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeJobs.length === 0 ? (
              <p className="text-muted-foreground text-sm">No active jobs on the floor</p>
            ) : (
              activeJobs.slice(0, 6).map((job) => (
                <div key={job.id}>
                  <div className="flex items-center justify-between py-2">
                    <div>
                      <p className="font-medium">{job.booking.customer.name}</p>
                      <p className="text-muted-foreground text-xs">
                        {job.booking.vehicle?.model ?? "Vehicle TBD"} ·{" "}
                        {job.technician?.name ?? "Unassigned"}
                      </p>
                    </div>
                    <JobStatusBadge status={job.status} />
                  </div>
                  <Separator />
                </div>
              ))
            )}
            <Button asChild variant="outline" className="w-full">
              <Link href="/admin/jobs">View all jobs</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Inquiries</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {stats.recentInquiries.length === 0 ? (
              <p className="text-muted-foreground text-sm">No inquiries yet</p>
            ) : (
              stats.recentInquiries.map((inquiry) => (
                <div key={inquiry.id}>
                  <div className="flex items-center justify-between py-2">
                    <div>
                      <p className="font-medium">{inquiry.name}</p>
                      <p className="text-muted-foreground text-xs">
                        {inquiry.serviceRequest}
                      </p>
                    </div>
                    <InquiryStatusBadge status={inquiry.status} />
                  </div>
                  <Separator />
                </div>
              ))
            )}
            <Button asChild variant="outline" className="w-full">
              <Link href="/admin/leads">View all leads</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="size-5" />
            Job Status Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-4">
            {stats.jobsByStatus.map((item) => (
              <div
                key={item.status}
                className="bg-muted/50 flex flex-col items-center rounded-lg border p-4"
              >
                <p className="text-2xl font-bold">{item.count}</p>
                <p className="text-muted-foreground text-sm">
                  {JOB_STATUS_LABELS[item.status as keyof typeof JOB_STATUS_LABELS] ??
                    item.status}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
