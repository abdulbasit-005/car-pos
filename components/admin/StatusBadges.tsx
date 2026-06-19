import { Badge } from "@/components/ui/badge";
import {
  INQUIRY_STATUS_LABELS,
  JOB_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
  type InquiryStatus,
  type JobStatus,
  type PaymentStatus,
} from "@/lib/constants";
import type { VariantProps } from "class-variance-authority";
import type { badgeVariants } from "@/components/ui/badge";

type BadgeVariant = VariantProps<typeof badgeVariants>["variant"];

const inquiryVariants: Record<InquiryStatus, BadgeVariant> = {
  JUST_INQUIRY: "secondary",
  INTERESTED: "outline",
  CONFIRMED_BOOKING: "default",
};

const jobVariants: Record<JobStatus, BadgeVariant> = {
  PENDING: "secondary",
  IN_PROGRESS: "default",
  COMPLETED: "outline",
  DELIVERED: "default",
};

const paymentVariants: Record<PaymentStatus, BadgeVariant> = {
  UNPAID: "destructive",
  PARTIAL: "outline",
  PAID: "secondary",
};

export function InquiryStatusBadge({ status }: { status: string }) {
  const key = status as InquiryStatus;
  return (
    <Badge variant={inquiryVariants[key] ?? "outline"}>
      {INQUIRY_STATUS_LABELS[key] ?? status}
    </Badge>
  );
}

export function JobStatusBadge({ status }: { status: string }) {
  const key = status as JobStatus;
  return (
    <Badge variant={jobVariants[key] ?? "outline"}>
      {JOB_STATUS_LABELS[key] ?? status}
    </Badge>
  );
}

export function PaymentStatusBadge({ status }: { status: string }) {
  const key = status as PaymentStatus;
  return (
    <Badge variant={paymentVariants[key] ?? "outline"}>
      {PAYMENT_STATUS_LABELS[key] ?? status}
    </Badge>
  );
}
