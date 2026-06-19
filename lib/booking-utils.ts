import { startOfDay, endOfDay } from "date-fns";
import { db } from "./db";

export async function getCapacitySettings() {
  let settings = await db.capacitySettings.findUnique({
    where: { id: "default" },
  });

  if (!settings) {
    settings = await db.capacitySettings.create({
      data: { id: "default", maxVehiclesPerDay: 6 },
    });
  }

  return settings;
}

export async function getBookingCountForDate(date: Date) {
  return db.booking.count({
    where: {
      scheduledDate: {
        gte: startOfDay(date),
        lte: endOfDay(date),
      },
    },
  });
}

export async function isDateAvailable(date: Date) {
  const settings = await getCapacitySettings();
  const count = await getBookingCountForDate(date);
  return count < settings.maxVehiclesPerDay;
}

export async function assertDateAvailable(date: Date) {
  const available = await isDateAvailable(date);
  if (!available) {
    const settings = await getCapacitySettings();
    throw new Error(
      `Daily capacity reached (${settings.maxVehiclesPerDay} vehicles). Choose another date.`
    );
  }
}

export function calculatePaymentStatus(
  grossTotal: number,
  depositAmount: number,
  paidAmount: number
): "UNPAID" | "PARTIAL" | "PAID" {
  const totalPaid = depositAmount + paidAmount;
  if (totalPaid >= grossTotal && grossTotal > 0) return "PAID";
  if (totalPaid > 0) return "PARTIAL";
  return "UNPAID";
}

export function recalculateJobBalance(
  grossTotal: number,
  depositAmount: number,
  paymentsTotal: number
) {
  const totalPaid = depositAmount + paymentsTotal;
  return Math.max(0, grossTotal - totalPaid);
}
