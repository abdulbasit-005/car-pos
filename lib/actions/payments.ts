"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth";
import { PaymentStatus } from "@/lib/constants";
import { paymentSchema } from "@/lib/validations";

export async function recordPayment(formData: FormData) {
  await requireSession();

  const parsed = paymentSchema.safeParse({
    jobId: formData.get("jobId"),
    amount: formData.get("amount"),
    method: formData.get("method") || "cash",
    notes: formData.get("notes"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid payment" };
  }

  const job = await db.job.findUnique({
    where: { id: parsed.data.jobId },
    include: { payments: true },
  });

  if (!job) return { error: "Job not found" };

  await db.payment.create({
    data: {
      jobId: parsed.data.jobId,
      amount: parsed.data.amount,
      method: parsed.data.method,
      notes: parsed.data.notes || null,
    },
  });

  const paymentsTotal =
    job.payments.reduce((s, p) => s + p.amount, 0) + parsed.data.amount;
  const totalPaid = job.depositAmount + paymentsTotal;
  const balanceDue = Math.max(0, job.grossTotal - totalPaid);

  let paymentStatus: string = PaymentStatus.UNPAID;
  if (totalPaid >= job.grossTotal && job.grossTotal > 0) {
    paymentStatus = PaymentStatus.PAID;
  } else if (totalPaid > 0) {
    paymentStatus = PaymentStatus.PARTIAL;
  }

  await db.job.update({
    where: { id: parsed.data.jobId },
    data: { balanceDue, paymentStatus },
  });

  revalidatePath("/admin/jobs");
  revalidatePath("/admin");
  return { success: true };
}
