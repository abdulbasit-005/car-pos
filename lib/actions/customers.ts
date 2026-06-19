"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth";
import { customerSchema, vehicleSchema } from "@/lib/validations";

export async function createCustomer(formData: FormData) {
  await requireSession();

  const parsed = customerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    notes: formData.get("notes"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid data" };
  }

  const customer = await db.customer.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email || null,
      phone: parsed.data.phone,
      notes: parsed.data.notes || null,
    },
  });

  revalidatePath("/admin/customers");
  return { success: true, id: customer.id };
}

export async function createVehicle(formData: FormData) {
  await requireSession();

  const parsed = vehicleSchema.safeParse({
    customerId: formData.get("customerId"),
    make: formData.get("make"),
    model: formData.get("model"),
    variant: formData.get("variant"),
    paintColorCode: formData.get("paintColorCode"),
    licensePlate: formData.get("licensePlate"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid data" };
  }

  const vehicle = await db.vehicle.create({
    data: {
      customerId: parsed.data.customerId,
      make: parsed.data.make || null,
      model: parsed.data.model,
      variant: parsed.data.variant || null,
      paintColorCode: parsed.data.paintColorCode || null,
      licensePlate: parsed.data.licensePlate || null,
    },
  });

  revalidatePath("/admin/customers");
  revalidatePath(`/admin/customers/${parsed.data.customerId}`);
  return { success: true, id: vehicle.id };
}

export async function getCustomers() {
  await requireSession();
  return db.customer.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      vehicles: true,
      _count: { select: { bookings: true, inquiries: true } },
    },
  });
}

export async function getCustomerById(id: string) {
  await requireSession();
  return db.customer.findUnique({
    where: { id },
    include: {
      vehicles: true,
      inquiries: { orderBy: { createdAt: "desc" } },
      bookings: {
        orderBy: { scheduledDate: "desc" },
        include: { job: true, services: { include: { service: true } } },
      },
    },
  });
}

export async function findOrCreateCustomer(data: {
  name: string;
  email?: string;
  phone: string;
}) {
  const existing = await db.customer.findFirst({
    where: { phone: data.phone },
  });

  if (existing) {
    return existing;
  }

  return db.customer.create({
    data: {
      name: data.name,
      email: data.email || null,
      phone: data.phone,
    },
  });
}
