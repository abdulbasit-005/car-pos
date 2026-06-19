import { z } from "zod";
import { InquiryChannel, InquiryStatus, JobStatus } from "./constants";

export const inquirySchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().min(1, "Phone is required"),
  serviceRequest: z.string().min(1, "Service is required"),
  message: z.string().optional(),
  channel: z.enum([
    InquiryChannel.WEB,
    InquiryChannel.PHONE,
    InquiryChannel.WHATSAPP,
    InquiryChannel.WALK_IN,
  ]).optional(),
});

export const customerSchema = z.object({
  name: z.string().min(1),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().min(1),
  notes: z.string().optional(),
});

export const vehicleSchema = z.object({
  customerId: z.string().min(1),
  make: z.string().optional(),
  model: z.string().min(1),
  variant: z.string().optional(),
  paintColorCode: z.string().optional(),
  licensePlate: z.string().optional(),
});

export const bookingSchema = z.object({
  customerId: z.string().min(1),
  vehicleId: z.string().optional(),
  inquiryId: z.string().optional(),
  bayId: z.string().optional(),
  scheduledDate: z.string().min(1),
  arrivalWindow: z.string().optional(),
  notes: z.string().optional(),
  serviceIds: z.array(z.string()).min(1, "Select at least one service"),
});

export const serviceSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  price: z.coerce.number().min(0),
  category: z.string().optional(),
  isActive: z.boolean().optional(),
});

export const paymentSchema = z.object({
  jobId: z.string().min(1),
  amount: z.coerce.number().positive(),
  method: z.string().default("cash"),
  notes: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const updateInquiryStatusSchema = z.object({
  id: z.string().min(1),
  status: z.enum([
    InquiryStatus.JUST_INQUIRY,
    InquiryStatus.INTERESTED,
    InquiryStatus.CONFIRMED_BOOKING,
  ]),
});

export const updateJobStatusSchema = z.object({
  id: z.string().min(1),
  status: z.enum([
    JobStatus.PENDING,
    JobStatus.IN_PROGRESS,
    JobStatus.COMPLETED,
    JobStatus.DELIVERED,
  ]),
});

export const capacitySchema = z.object({
  maxVehiclesPerDay: z.coerce.number().int().min(1).max(50),
});
