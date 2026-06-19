"use client";

import { format } from "date-fns";
import { updateInquiryStatus } from "@/lib/actions/inquiries";
import { createBookingFromInquiry } from "@/lib/actions/bookings";
import { InquiryStatus, INQUIRY_STATUS_LABELS } from "@/lib/constants";
import { InquiryStatusBadge } from "@/components/admin/StatusBadges";
import { FormMessage } from "@/components/admin/FormMessage";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";

type Inquiry = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  serviceRequest: string;
  channel: string;
  status: string;
  createdAt: string;
  booking: { id: string } | null;
};

type Service = { id: string; name: string; price: number };
type Bay = { id: string; name: string };

export function LeadsTable({
  inquiries,
  services,
  bays,
}: {
  inquiries: Inquiry[];
  services: Service[];
  bays: Bay[];
}) {
  const [bookingInquiry, setBookingInquiry] = useState<Inquiry | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [bayId, setBayId] = useState<string>("");

  async function handleStatusChange(id: string, status: string) {
    const fd = new FormData();
    fd.set("id", id);
    fd.set("status", status);
    await updateInquiryStatus(fd);
  }

  async function handleBook(formData: FormData) {
    setError(null);
    const result = await createBookingFromInquiry(formData);
    if (result.error) {
      setError(result.error);
    } else {
      setBookingInquiry(null);
      setBayId("");
    }
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Service</TableHead>
            <TableHead>Channel</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {inquiries.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-muted-foreground h-24 text-center">
                No inquiries yet
              </TableCell>
            </TableRow>
          ) : (
            inquiries.map((inquiry) => (
              <TableRow key={inquiry.id}>
                <TableCell>
                  {format(new Date(inquiry.createdAt), "MMM d, yyyy")}
                </TableCell>
                <TableCell>
                  <div className="font-medium">{inquiry.name}</div>
                  <div className="text-muted-foreground text-xs">{inquiry.phone}</div>
                </TableCell>
                <TableCell>{inquiry.serviceRequest}</TableCell>
                <TableCell>{inquiry.channel}</TableCell>
                <TableCell>
                  <Select
                    value={inquiry.status}
                    onValueChange={(v) => handleStatusChange(inquiry.id, v)}
                    disabled={!!inquiry.booking}
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(INQUIRY_STATUS_LABELS).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="text-right">
                  {inquiry.booking ? (
                    <InquiryStatusBadge status={InquiryStatus.CONFIRMED_BOOKING} />
                  ) : (
                    <Dialog
                      open={bookingInquiry?.id === inquiry.id}
                      onOpenChange={(open) => {
                        if (!open) {
                          setBookingInquiry(null);
                          setBayId("");
                        }
                      }}
                    >
                      <DialogTrigger asChild>
                        <Button
                          size="sm"
                          onClick={() => setBookingInquiry(inquiry)}
                        >
                          Book
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Convert to Booking</DialogTitle>
                          <DialogDescription>
                            Schedule {inquiry.name} for a workshop slot
                          </DialogDescription>
                        </DialogHeader>
                        <form action={handleBook} className="space-y-4">
                          <input type="hidden" name="inquiryId" value={inquiry.id} />
                          {bayId && <input type="hidden" name="bayId" value={bayId} />}
                          <div className="space-y-2">
                            <Label htmlFor="scheduledDate">Scheduled Date</Label>
                            <Input
                              id="scheduledDate"
                              name="scheduledDate"
                              type="date"
                              required
                              min={new Date().toISOString().split("T")[0]}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="arrivalWindow">Arrival Window</Label>
                            <Input
                              id="arrivalWindow"
                              name="arrivalWindow"
                              placeholder="e.g. 9:00 AM - 10:00 AM"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Bay</Label>
                            <Select value={bayId} onValueChange={setBayId}>
                              <SelectTrigger>
                                <SelectValue placeholder="Select bay" />
                              </SelectTrigger>
                              <SelectContent>
                                {bays.map((bay) => (
                                  <SelectItem key={bay.id} value={bay.id}>
                                    {bay.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label>Services</Label>
                            <ScrollArea className="h-32 rounded-md border p-3">
                              <div className="space-y-3">
                                {services.map((service) => (
                                  <label
                                    key={service.id}
                                    className="flex items-center gap-2 text-sm"
                                  >
                                    <input
                                      type="checkbox"
                                      name="serviceIds"
                                      value={service.id}
                                      className="size-4 rounded border"
                                      defaultChecked={inquiry.serviceRequest
                                        .toLowerCase()
                                        .includes(
                                          service.name.toLowerCase().split(" ")[0]
                                        )}
                                    />
                                    {service.name} — ${service.price}
                                  </label>
                                ))}
                              </div>
                            </ScrollArea>
                          </div>
                          {error && <FormMessage message={error} type="error" />}
                          <Button type="submit" className="w-full">
                            Confirm Booking
                          </Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                  )}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
