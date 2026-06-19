"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth";
import { InquiryStatus, JobStatus, PaymentStatus } from "@/lib/constants";
import { bookingSchema } from "@/lib/validations";
import { assertDateAvailable } from "@/lib/booking-utils";
import { findOrCreateCustomer } from "./customers";

export async function createBooking(data: {
  customerId: string;
  vehicleId?: string;
  inquiryId?: string;
  bayId?: string;
  scheduledDate: string;
  arrivalWindow?: string;
  notes?: string;
  serviceIds: string[];
}) {
  await requireSession();

  const parsed = bookingSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid booking data" };
  }

  const scheduledDate = new Date(parsed.data.scheduledDate);

  try {
    await assertDateAvailable(scheduledDate);
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Date unavailable" };
  }

  const services = await db.service.findMany({
    where: { id: { in: parsed.data.serviceIds }, isActive: true },
  });

  if (services.length === 0) {
    return { error: "No valid services selected" };
  }

  const grossTotal = services.reduce((sum, s) => sum + s.price, 0);

  const booking = await db.$transaction(async (tx) => {
    const created = await tx.booking.create({
      data: {
        customerId: parsed.data.customerId,
        vehicleId: parsed.data.vehicleId || null,
        inquiryId: parsed.data.inquiryId || null,
        bayId: parsed.data.bayId || null,
        scheduledDate,
        arrivalWindow: parsed.data.arrivalWindow || null,
        notes: parsed.data.notes || null,
        services: {
          create: services.map((s) => ({
            serviceId: s.id,
            price: s.price,
          })),
        },
      },
    });

    await tx.job.create({
      data: {
        bookingId: created.id,
        vehicleId: parsed.data.vehicleId || null,
        status: JobStatus.PENDING,
        paymentStatus: PaymentStatus.UNPAID,
        grossTotal,
        depositAmount: 0,
        balanceDue: grossTotal,
        services: {
          create: services.map((s) => ({
            serviceId: s.id,
            price: s.price,
          })),
        },
      },
    });

    if (parsed.data.inquiryId) {
      await tx.inquiry.update({
        where: { id: parsed.data.inquiryId },
        data: { status: InquiryStatus.CONFIRMED_BOOKING },
      });
    }

    return created;
  });

  revalidatePath("/admin/bookings");
  revalidatePath("/admin/jobs");
  revalidatePath("/admin/leads");
  revalidatePath("/admin");
  return { success: true, id: booking.id };
}

export async function createBookingFromInquiry(formData: FormData) {
  await requireSession();

  const inquiryId = formData.get("inquiryId") as string;
  const inquiry = await db.inquiry.findUnique({ where: { id: inquiryId } });
  if (!inquiry) return { error: "Inquiry not found" };

  const customer = await findOrCreateCustomer({
    name: inquiry.name,
    email: inquiry.email ?? undefined,
    phone: inquiry.phone,
  });

  if (!inquiry.customerId) {
    await db.inquiry.update({
      where: { id: inquiryId },
      data: { customerId: customer.id },
    });
  }

  const serviceIds = formData.getAll("serviceIds") as string[];
  if (serviceIds.length === 0) {
    const matched = await db.service.findFirst({
      where: {
        name: { contains: inquiry.serviceRequest.split(" - ")[0] },
        isActive: true,
      },
    });
    if (matched) serviceIds.push(matched.id);
  }

  if (serviceIds.length === 0) {
    return { error: "Select at least one service" };
  }

  return createBooking({
    customerId: customer.id,
    inquiryId,
    scheduledDate: formData.get("scheduledDate") as string,
    arrivalWindow: (formData.get("arrivalWindow") as string) || undefined,
    bayId: (formData.get("bayId") as string) || undefined,
    notes: (formData.get("notes") as string) || undefined,
    serviceIds,
  });
}

export async function createBookingFromForm(formData: FormData) {
  await requireSession();

  return createBooking({
    customerId: formData.get("customerId") as string,
    vehicleId: (formData.get("vehicleId") as string) || undefined,
    bayId: (formData.get("bayId") as string) || undefined,
    scheduledDate: formData.get("scheduledDate") as string,
    arrivalWindow: (formData.get("arrivalWindow") as string) || undefined,
    notes: (formData.get("notes") as string) || undefined,
    serviceIds: formData.getAll("serviceIds") as string[],
  });
}

export async function getBookings() {
  await requireSession();
  return db.booking.findMany({
    orderBy: { scheduledDate: "desc" },
    include: {
      customer: true,
      vehicle: true,
      bay: true,
      services: { include: { service: true } },
      job: true,
      inquiry: true,
    },
  });
}

export async function getAvailableDates(startDate: Date, days: number) {
  const settings = await db.capacitySettings.findUnique({
    where: { id: "default" },
  });
  const max = settings?.maxVehiclesPerDay ?? 6;

  const dates: { date: string; available: number; max: number }[] = [];

  for (let i = 0; i < days; i++) {
    const d = new Date(startDate);
    d.setDate(d.getDate() + i);
    const { startOfDay, endOfDay } = await import("date-fns");
    const count = await db.booking.count({
      where: {
        scheduledDate: { gte: startOfDay(d), lte: endOfDay(d) },
      },
    });
    dates.push({
      date: d.toISOString().split("T")[0],
      available: max - count,
      max,
    });
  }

  return dates;
}

export async function getBays() {
  return db.bay.findMany({ where: { isActive: true }, orderBy: { name: "asc" } });
}
