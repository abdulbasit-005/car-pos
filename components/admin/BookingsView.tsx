"use client";

import { format } from "date-fns";
import { createBookingFromForm } from "@/lib/actions/bookings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { JobStatusBadge } from "@/components/admin/StatusBadges";
import { FormMessage } from "@/components/admin/FormMessage";
import { useState } from "react";

type Booking = {
  id: string;
  scheduledDate: string;
  arrivalWindow: string | null;
  customer: { name: string; phone: string };
  vehicle: { model: string; licensePlate: string | null } | null;
  bay: { name: string } | null;
  services: { service: { name: string }; price: number }[];
  job: { id: string; status: string } | null;
};

type Customer = {
  id: string;
  name: string;
  phone: string;
  vehicles: { id: string; model: string; licensePlate: string | null }[];
};

type Service = { id: string; name: string; price: number };
type Bay = { id: string; name: string };
type Availability = { date: string; available: number; max: number };

export function BookingsView({
  bookings,
  customers,
  services,
  bays,
  availability,
}: {
  bookings: Booking[];
  customers: Customer[];
  services: Service[];
  bays: Bay[];
  availability: Availability[];
}) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>("");
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>("");
  const [selectedBayId, setSelectedBayId] = useState<string>("");

  const selectedCustomer = customers.find((c) => c.id === selectedCustomerId);

  async function handleCreate(formData: FormData) {
    setError(null);
    setSuccess(null);
    const result = await createBookingFromForm(formData);
    if (result.error) {
      setError(result.error);
    } else {
      setSuccess("Booking created with job ticket");
      (document.getElementById("booking-form") as HTMLFormElement)?.reset();
      setSelectedCustomerId("");
      setSelectedVehicleId("");
      setSelectedBayId("");
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-7">
        {availability.slice(0, 7).map((day) => (
          <Card
            key={day.date}
            className={day.available === 0 ? "opacity-60" : undefined}
          >
            <CardContent className="p-3 text-center">
              <p className="text-muted-foreground text-xs">
                {format(new Date(day.date + "T12:00:00"), "EEE")}
              </p>
              <p className="text-lg font-semibold">
                {format(new Date(day.date + "T12:00:00"), "d")}
              </p>
              <Badge variant={day.available > 0 ? "secondary" : "destructive"}>
                {day.available}/{day.max} slots
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>New Booking</CardTitle>
          <CardDescription>Schedule a customer within daily capacity limits</CardDescription>
        </CardHeader>
        <CardContent>
          <form id="booking-form" action={handleCreate} className="grid gap-4 sm:grid-cols-2">
            <input type="hidden" name="customerId" value={selectedCustomerId} />
            {selectedVehicleId && (
              <input type="hidden" name="vehicleId" value={selectedVehicleId} />
            )}
            {selectedBayId && (
              <input type="hidden" name="bayId" value={selectedBayId} />
            )}
            <div className="space-y-2">
              <Label>Customer</Label>
              <Select
                value={selectedCustomerId}
                onValueChange={(v) => {
                  setSelectedCustomerId(v);
                  setSelectedVehicleId("");
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select customer" />
                </SelectTrigger>
                <SelectContent>
                  {customers.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.name} — {c.phone}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Vehicle</Label>
              <Select
                value={selectedVehicleId}
                onValueChange={setSelectedVehicleId}
                disabled={!selectedCustomer}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Optional" />
                </SelectTrigger>
                <SelectContent>
                  {selectedCustomer?.vehicles.map((v) => (
                    <SelectItem key={v.id} value={v.id}>
                      {v.model} {v.licensePlate ? `(${v.licensePlate})` : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="scheduledDate">Date</Label>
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
                placeholder="9:00 AM - 10:00 AM"
              />
            </div>
            <div className="space-y-2">
              <Label>Bay</Label>
              <Select value={selectedBayId} onValueChange={setSelectedBayId}>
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
            <div className="space-y-2 sm:col-span-2">
              <Label>Services</Label>
              <div className="grid gap-2 sm:grid-cols-2">
                {services.map((service) => (
                  <label
                    key={service.id}
                    className="flex items-center gap-2 rounded-md border p-3 text-sm"
                  >
                    <input type="checkbox" name="serviceIds" value={service.id} />
                    {service.name} — ${service.price}
                  </label>
                ))}
              </div>
            </div>
            <div className="space-y-3 sm:col-span-2">
              <Button type="submit" disabled={!selectedCustomerId}>
                Create Booking
              </Button>
              {error && <FormMessage message={error} type="error" />}
              {success && <FormMessage message={success} type="success" />}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Services</TableHead>
              <TableHead>Bay</TableHead>
              <TableHead>Job Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell>
                  <div>{format(new Date(booking.scheduledDate), "MMM d, yyyy")}</div>
                  <div className="text-muted-foreground text-xs">
                    {booking.arrivalWindow}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="font-medium">{booking.customer.name}</div>
                  <div className="text-muted-foreground text-xs">
                    {booking.vehicle?.model ?? "No vehicle"}
                  </div>
                </TableCell>
                <TableCell className="text-sm">
                  {booking.services.map((s) => s.service.name).join(", ")}
                </TableCell>
                <TableCell>{booking.bay?.name ?? "—"}</TableCell>
                <TableCell>
                  {booking.job ? (
                    <JobStatusBadge status={booking.job.status} />
                  ) : (
                    "—"
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
