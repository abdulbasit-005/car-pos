"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth";
import { serviceSchema } from "@/lib/validations";

export async function createService(formData: FormData) {
  await requireSession();

  const parsed = serviceSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    price: formData.get("price"),
    category: formData.get("category"),
    isActive: formData.get("isActive") === "true",
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid data" };
  }

  await db.service.create({ data: parsed.data });
  revalidatePath("/admin/services");
  revalidatePath("/");
  return { success: true };
}

export async function updateService(formData: FormData) {
  await requireSession();

  const id = formData.get("id") as string;
  const parsed = serviceSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    price: formData.get("price"),
    category: formData.get("category"),
    isActive: formData.get("isActive") === "true",
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid data" };
  }

  await db.service.update({ where: { id }, data: parsed.data });
  revalidatePath("/admin/services");
  revalidatePath("/");
  return { success: true };
}

export async function toggleServiceActive(formData: FormData) {
  await requireSession();

  const id = formData.get("id") as string;
  const service = await db.service.findUnique({ where: { id } });
  if (!service) return { error: "Not found" };

  await db.service.update({
    where: { id },
    data: { isActive: !service.isActive },
  });

  revalidatePath("/admin/services");
  revalidatePath("/");
  return { success: true };
}

export async function getServices(activeOnly = false) {
  return db.service.findMany({
    where: activeOnly ? { isActive: true } : undefined,
    orderBy: [{ category: "asc" }, { name: "asc" }],
  });
}

export async function getAdminServices() {
  await requireSession();
  return getServices();
}
