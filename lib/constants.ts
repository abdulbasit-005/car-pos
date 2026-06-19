export const InquiryStatus = {
  JUST_INQUIRY: "JUST_INQUIRY",
  INTERESTED: "INTERESTED",
  CONFIRMED_BOOKING: "CONFIRMED_BOOKING",
} as const;

export type InquiryStatus = (typeof InquiryStatus)[keyof typeof InquiryStatus];

export const InquiryChannel = {
  WEB: "WEB",
  PHONE: "PHONE",
  WHATSAPP: "WHATSAPP",
  WALK_IN: "WALK_IN",
} as const;

export type InquiryChannel = (typeof InquiryChannel)[keyof typeof InquiryChannel];

export const JobStatus = {
  PENDING: "PENDING",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
  DELIVERED: "DELIVERED",
} as const;

export type JobStatus = (typeof JobStatus)[keyof typeof JobStatus];

export const PaymentStatus = {
  UNPAID: "UNPAID",
  PARTIAL: "PARTIAL",
  PAID: "PAID",
} as const;

export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];

export const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
  JUST_INQUIRY: "Just Inquiry",
  INTERESTED: "Interested",
  CONFIRMED_BOOKING: "Confirmed Booking",
};

export const JOB_STATUS_LABELS: Record<JobStatus, string> = {
  PENDING: "Pending",
  IN_PROGRESS: "In Progress",
  COMPLETED: "Completed",
  DELIVERED: "Delivered",
};

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  UNPAID: "Unpaid",
  PARTIAL: "Partial",
  PAID: "Paid",
};

export const JOB_STATUS_FLOW: JobStatus[] = [
  JobStatus.PENDING,
  JobStatus.IN_PROGRESS,
  JobStatus.COMPLETED,
  JobStatus.DELIVERED,
];
