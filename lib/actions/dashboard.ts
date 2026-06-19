"use server";

import { revalidatePath } from "next/cache";
import { startOfDay, endOfDay, startOfMonth, endOfMonth } from "date-fns";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth";
import { JobStatus, PaymentStatus } from "@/lib/constants";
import { capacitySchema } from "@/lib/validations";

export async function getDashboardStats() {
  await requireSession();

  const today = new Date();
  const todayStart = startOfDay(today);
  const todayEnd = endOfDay(today);
  const monthStart = startOfMonth(today);
  const monthEnd = endOfMonth(today);

  const [
    todayBookings,
    activeJobs,
    pendingJobs,
    completedJobs,
    todayPayments,
    monthPayments,
    unpaidJobs,
    recentInquiries,
    jobsByStatus,
  ] = await Promise.all([
    db.booking.count({
      where: { scheduledDate: { gte: todayStart, lte: todayEnd } },
    }),
    db.job.count({
      where: { status: { in: [JobStatus.PENDING, JobStatus.IN_PROGRESS] } },
    }),
    db.job.count({ where: { status: JobStatus.PENDING } }),
    db.job.count({
      where: {
        status: { in: [JobStatus.COMPLETED, JobStatus.DELIVERED] },
        updatedAt: { gte: todayStart, lte: todayEnd },
      },
    }),
    db.payment.findMany({
      where: { createdAt: { gte: todayStart, lte: todayEnd } },
    }),
    db.payment.findMany({
      where: { createdAt: { gte: monthStart, lte: monthEnd } },
    }),
    db.job.count({
      where: { paymentStatus: { not: PaymentStatus.PAID } },
    }),
    db.inquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    db.job.groupBy({
      by: ["status"],
      _count: { status: true },
    }),
  ]);

  const todayDeposits = await db.job.findMany({
    where: { createdAt: { gte: todayStart, lte: todayEnd } },
    select: { depositAmount: true },
  });

  const dailySales =
    todayPayments.reduce((s, p) => s + p.amount, 0) +
    todayDeposits.reduce((s, j) => s + j.depositAmount, 0);

  const monthlySales = monthPayments.reduce((s, p) => s + p.amount, 0);

  return {
    todayBookings,
    activeJobs,
    pendingJobs,
    completedJobs,
    dailySales,
    monthlySales,
    unpaidJobs,
    recentInquiries,
    jobsByStatus: jobsByStatus.map((g) => ({
      status: g.status,
      count: g._count.status,
    })),
  };
}

export async function updateCapacity(formData: FormData) {
  await requireSession();

  const parsed = capacitySchema.safeParse({
    maxVehiclesPerDay: formData.get("maxVehiclesPerDay"),
  });

  if (!parsed.success) {
    return { error: "Invalid capacity value" };
  }

  await db.capacitySettings.upsert({
    where: { id: "default" },
    update: { maxVehiclesPerDay: parsed.data.maxVehiclesPerDay },
    create: {
      id: "default",
      maxVehiclesPerDay: parsed.data.maxVehiclesPerDay,
    },
  });

  revalidatePath("/admin/settings");
  revalidatePath("/admin/bookings");
  return { success: true };
}

export async function getCapacitySettings() {
  await requireSession();
  return db.capacitySettings.findUnique({ where: { id: "default" } });
}
