"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth";
import { JobStatus, PaymentStatus } from "@/lib/constants";
import { updateJobStatusSchema } from "@/lib/validations";

export async function updateJobStatus(formData: FormData) {
  await requireSession();

  const parsed = updateJobStatusSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
  });

  if (!parsed.success) {
    return { error: "Invalid status" };
  }

  const job = await db.job.findUnique({
    where: { id: parsed.data.id },
    include: { payments: true },
  });

  if (!job) return { error: "Job not found" };

  if (
    parsed.data.status === JobStatus.DELIVERED &&
    job.paymentStatus !== PaymentStatus.PAID
  ) {
    return {
      error: "Cannot deliver vehicle until payment is complete. Record payment first.",
    };
  }

  const updateData: {
    status: string;
    completedAt?: Date;
    deliveredAt?: Date;
  } = { status: parsed.data.status };

  if (parsed.data.status === JobStatus.COMPLETED) {
    updateData.completedAt = new Date();
  }
  if (parsed.data.status === JobStatus.DELIVERED) {
    updateData.deliveredAt = new Date();
  }

  await db.job.update({
    where: { id: parsed.data.id },
    data: updateData,
  });

  revalidatePath("/admin/jobs");
  revalidatePath("/admin");
  return { success: true };
}

export async function assignTechnician(formData: FormData) {
  await requireSession();

  const jobId = formData.get("jobId") as string;
  const technicianId = formData.get("technicianId") as string;

  await db.job.update({
    where: { id: jobId },
    data: { technicianId: technicianId || null },
  });

  revalidatePath("/admin/jobs");
  revalidatePath("/admin");
  return { success: true };
}

export async function getJobs() {
  await requireSession();
  return db.job.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      booking: {
        include: {
          customer: true,
          vehicle: true,
          bay: true,
        },
      },
      technician: true,
      services: { include: { service: true } },
      payments: true,
    },
  });
}

export async function getJobById(id: string) {
  await requireSession();
  return db.job.findUnique({
    where: { id },
    include: {
      booking: {
        include: {
          customer: true,
          vehicle: true,
          bay: true,
        },
      },
      technician: true,
      services: { include: { service: true } },
      payments: { orderBy: { createdAt: "desc" } },
    },
  });
}

export async function getStaff() {
  await requireSession();
  return db.staff.findMany({ orderBy: { name: "asc" } });
}

export async function updateJobDeposit(formData: FormData) {
  await requireSession();

  const jobId = formData.get("jobId") as string;
  const deposit = parseFloat(formData.get("deposit") as string);

  const job = await db.job.findUnique({
    where: { id: jobId },
    include: { payments: true },
  });
  if (!job) return { error: "Job not found" };

  const paymentsTotal = job.payments.reduce((s, p) => s + p.amount, 0);
  const totalPaid = deposit + paymentsTotal;
  const balanceDue = Math.max(0, job.grossTotal - totalPaid);

  let paymentStatus: string = PaymentStatus.UNPAID;
  if (totalPaid >= job.grossTotal && job.grossTotal > 0) {
    paymentStatus = PaymentStatus.PAID;
  } else if (totalPaid > 0) {
    paymentStatus = PaymentStatus.PARTIAL;
  }

  await db.job.update({
    where: { id: jobId },
    data: { depositAmount: deposit, balanceDue, paymentStatus },
  });

  revalidatePath("/admin/jobs");
  revalidatePath("/admin");
  return { success: true };
}
