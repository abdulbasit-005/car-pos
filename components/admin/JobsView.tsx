"use client";

import { format } from "date-fns";
import {
  updateJobStatus,
  assignTechnician,
  updateJobDeposit,
} from "@/lib/actions/jobs";
import { recordPayment } from "@/lib/actions/payments";
import { JOB_STATUS_FLOW, JOB_STATUS_LABELS } from "@/lib/constants";
import { JobStatusBadge, PaymentStatusBadge } from "@/components/admin/StatusBadges";
import { FormMessage } from "@/components/admin/FormMessage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState } from "react";

type Job = {
  id: string;
  status: string;
  paymentStatus: string;
  grossTotal: number;
  depositAmount: number;
  balanceDue: number;
  createdAt: string;
  booking: {
    customer: { name: string; phone: string };
    vehicle: { model: string; licensePlate: string | null } | null;
    bay: { name: string } | null;
    scheduledDate: string;
  };
  technician: { id: string; name: string } | null;
  services: { service: { name: string }; price: number }[];
  payments: { amount: number; method: string; createdAt: string }[];
};

type StaffMember = { id: string; name: string };

export function JobsView({
  jobs,
  staff,
}: {
  jobs: Job[];
  staff: StaffMember[];
}) {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);

  async function handleStatusChange(jobId: string, status: string) {
    setStatusError(null);
    const fd = new FormData();
    fd.set("id", jobId);
    fd.set("status", status);
    const result = await updateJobStatus(fd);
    if (result?.error) {
      setStatusError(result.error);
    }
  }

  async function handleAssign(jobId: string, technicianId: string) {
    const fd = new FormData();
    fd.set("jobId", jobId);
    fd.set("technicianId", technicianId);
    await assignTechnician(fd);
  }

  async function handlePayment(formData: FormData) {
    setPaymentError(null);
    const result = await recordPayment(formData);
    if (result?.error) {
      setPaymentError(result.error);
    } else {
      setSelectedJob(null);
    }
  }

  async function handleDeposit(formData: FormData) {
    await updateJobDeposit(formData);
  }

  const columns = JOB_STATUS_FLOW.map((status) => ({
    status,
    label: JOB_STATUS_LABELS[status],
    jobs: jobs.filter((j) => j.status === status),
  }));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-4">
        {columns.map((col) => (
          <Card key={col.status}>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center justify-between text-sm font-medium">
                {col.label}
                <Badge variant="secondary">{col.jobs.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {col.jobs.length === 0 ? (
                <p className="text-muted-foreground text-xs">No jobs</p>
              ) : (
                col.jobs.map((job) => (
                  <div key={job.id} className="rounded-md border p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium">{job.booking.customer.name}</p>
                        <p className="text-muted-foreground text-xs">
                          {job.booking.vehicle?.model ?? "Vehicle TBD"}
                        </p>
                      </div>
                      <PaymentStatusBadge status={job.paymentStatus} />
                    </div>
                    <p className="text-muted-foreground mt-2 text-xs">
                      ${job.grossTotal.toFixed(0)} · Balance ${job.balanceDue.toFixed(0)}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      {job.technician?.name ?? "Unassigned"}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {JOB_STATUS_FLOW.indexOf(
                        job.status as (typeof JOB_STATUS_FLOW)[number]
                      ) <
                        JOB_STATUS_FLOW.length - 1 && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            const idx = JOB_STATUS_FLOW.indexOf(
                              job.status as (typeof JOB_STATUS_FLOW)[number]
                            );
                            handleStatusChange(job.id, JOB_STATUS_FLOW[idx + 1]);
                          }}
                        >
                          Advance
                        </Button>
                      )}
                      <Dialog
                        open={selectedJob?.id === job.id}
                        onOpenChange={(open) => {
                          if (!open) {
                            setSelectedJob(null);
                            setPaymentError(null);
                            setStatusError(null);
                          }
                        }}
                      >
                        <DialogTrigger asChild>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setSelectedJob(job)}
                          >
                            Manage
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-h-[90vh] sm:max-w-md">
                          <DialogHeader>
                            <DialogTitle>{job.booking.customer.name}</DialogTitle>
                            <DialogDescription>
                              Manage job status, technician, and payments
                            </DialogDescription>
                          </DialogHeader>
                          <ScrollArea className="max-h-[60vh] pr-4">
                            <div className="space-y-4">
                              <div className="flex gap-2">
                                <JobStatusBadge status={job.status} />
                                <PaymentStatusBadge status={job.paymentStatus} />
                              </div>
                              {statusError && (
                                <FormMessage message={statusError} type="error" />
                              )}
                              <div className="space-y-2">
                                <Label>Technician</Label>
                                <Select
                                  value={job.technician?.id ?? ""}
                                  onValueChange={(v) => handleAssign(job.id, v)}
                                >
                                  <SelectTrigger>
                                    <SelectValue placeholder="Assign technician" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {staff.map((s) => (
                                      <SelectItem key={s.id} value={s.id}>
                                        {s.name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-2">
                                <Label>Status</Label>
                                <Select
                                  value={job.status}
                                  onValueChange={(v) =>
                                    handleStatusChange(job.id, v)
                                  }
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {JOB_STATUS_FLOW.map((s) => (
                                      <SelectItem key={s} value={s}>
                                        {JOB_STATUS_LABELS[s]}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="bg-muted/50 rounded-md border p-3 text-sm">
                                <p>Gross: ${job.grossTotal.toFixed(2)}</p>
                                <p>Deposit: ${job.depositAmount.toFixed(2)}</p>
                                <p>Balance: ${job.balanceDue.toFixed(2)}</p>
                                <Separator className="my-2" />
                                <ul className="text-muted-foreground space-y-1 text-xs">
                                  {job.services.map((s, i) => (
                                    <li key={i}>
                                      {s.service.name} — ${s.price}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <form action={handleDeposit} className="flex gap-2">
                                <input type="hidden" name="jobId" value={job.id} />
                                <Input
                                  name="deposit"
                                  type="number"
                                  step="0.01"
                                  defaultValue={job.depositAmount}
                                />
                                <Button type="submit" variant="outline">
                                  Set Deposit
                                </Button>
                              </form>
                              <form action={handlePayment} className="space-y-2">
                                <input type="hidden" name="jobId" value={job.id} />
                                <Label>Record Payment</Label>
                                <Input
                                  name="amount"
                                  type="number"
                                  step="0.01"
                                  required
                                  placeholder="Amount"
                                />
                                <Select name="method" defaultValue="cash">
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="cash">Cash</SelectItem>
                                    <SelectItem value="card">Card</SelectItem>
                                    <SelectItem value="transfer">Transfer</SelectItem>
                                  </SelectContent>
                                </Select>
                                {paymentError && (
                                  <FormMessage message={paymentError} type="error" />
                                )}
                                <Button type="submit" className="w-full">
                                  Record Payment
                                </Button>
                              </form>
                              {job.payments.length > 0 && (
                                <div className="text-muted-foreground text-xs">
                                  {job.payments.map((p, i) => (
                                    <div key={i}>
                                      ${p.amount} ({p.method}) —{" "}
                                      {format(new Date(p.createdAt), "MMM d")}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </ScrollArea>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
