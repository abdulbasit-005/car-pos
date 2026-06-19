"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth";
import { InquiryChannel, InquiryStatus } from "@/lib/constants";
import {
  inquirySchema,
  updateInquiryStatusSchema,
} from "@/lib/validations";

export async function createInquiry(data: {
  name: string;
  email?: string;
  phone: string;
  serviceRequest: string;
  message?: string;
  channel?: string;
}) {
  const parsed = inquirySchema.safeParse({
    ...data,
    channel: data.channel ?? InquiryChannel.WEB,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid data" };
  }

  const inquiry = await db.inquiry.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email || null,
      phone: parsed.data.phone,
      serviceRequest: parsed.data.serviceRequest,
      message: parsed.data.message || null,
      channel: parsed.data.channel ?? InquiryChannel.WEB,
      status: InquiryStatus.JUST_INQUIRY,
    },
  });

  revalidatePath("/admin/leads");
  revalidatePath("/admin");
  return { success: true, id: inquiry.id };
}

export async function createInquiryFromAdmin(formData: FormData) {
  await requireSession();

  const result = await createInquiry({
    name: formData.get("name") as string,
    email: (formData.get("email") as string) || undefined,
    phone: formData.get("phone") as string,
    serviceRequest: formData.get("serviceRequest") as string,
    message: (formData.get("message") as string) || undefined,
    channel: (formData.get("channel") as string) || InquiryChannel.PHONE,
  });

  return result;
}

export async function updateInquiryStatus(formData: FormData) {
  await requireSession();

  const parsed = updateInquiryStatusSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
  });

  if (!parsed.success) {
    return { error: "Invalid status update" };
  }

  await db.inquiry.update({
    where: { id: parsed.data.id },
    data: { status: parsed.data.status },
  });

  revalidatePath("/admin/leads");
  revalidatePath("/admin");
  return { success: true };
}

export async function getInquiries() {
  await requireSession();
  return db.inquiry.findMany({
    orderBy: { createdAt: "desc" },
    include: { customer: true, booking: true },
  });
}

export async function getInquiryById(id: string) {
  await requireSession();
  return db.inquiry.findUnique({
    where: { id },
    include: { customer: true, booking: { include: { job: true } } },
  });
}
