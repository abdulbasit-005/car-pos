"use client";

import { useState } from "react";
import { createCustomer, createVehicle } from "@/lib/actions/customers";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FormMessage } from "@/components/admin/FormMessage";

type Vehicle = {
  id: string;
  make: string | null;
  model: string;
  variant: string | null;
  licensePlate: string | null;
  paintColorCode: string | null;
};

type Customer = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  vehicles: Vehicle[];
  _count: { bookings: number; inquiries: number };
};

export function CustomersView({ customers }: { customers: Customer[] }) {
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  async function handleCreateCustomer(formData: FormData) {
    setMessage(null);
    const result = await createCustomer(formData);
    if (result.error) {
      setMessageType("error");
      setMessage(result.error);
    } else {
      setMessageType("success");
      setMessage("Customer created");
    }
  }

  async function handleCreateVehicle(formData: FormData) {
    setMessage(null);
    const result = await createVehicle(formData);
    if (result.error) {
      setMessageType("error");
      setMessage(result.error);
    } else {
      setSelectedCustomer(null);
      setMessageType("success");
      setMessage("Vehicle added");
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add Customer</CardTitle>
          <CardDescription>Create a new customer profile</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleCreateCustomer} className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="customer-name">Name</Label>
              <Input id="customer-name" name="name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="customer-phone">Phone</Label>
              <Input id="customer-phone" name="phone" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="customer-email">Email</Label>
              <Input id="customer-email" name="email" type="email" />
            </div>
            <div className="space-y-3 sm:col-span-3">
              <Button type="submit">Add Customer</Button>
              {message && <FormMessage message={message} type={messageType} />}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Vehicles</TableHead>
              <TableHead>Bookings</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell className="font-medium">{customer.name}</TableCell>
                <TableCell>
                  <div>{customer.phone}</div>
                  <div className="text-muted-foreground text-xs">{customer.email}</div>
                </TableCell>
                <TableCell>
                  {customer.vehicles.length === 0 ? (
                    "None"
                  ) : (
                    <ul className="text-sm">
                      {customer.vehicles.map((v) => (
                        <li key={v.id}>
                          {[v.make, v.model, v.variant].filter(Boolean).join(" ")}
                          {v.licensePlate && ` (${v.licensePlate})`}
                        </li>
                      ))}
                    </ul>
                  )}
                </TableCell>
                <TableCell>{customer._count.bookings}</TableCell>
                <TableCell className="text-right">
                  <Dialog
                    open={selectedCustomer?.id === customer.id}
                    onOpenChange={(open) => !open && setSelectedCustomer(null)}
                  >
                    <DialogTrigger asChild>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedCustomer(customer)}
                      >
                        Add Vehicle
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add Vehicle</DialogTitle>
                        <DialogDescription>
                          Link a vehicle to {customer.name}
                        </DialogDescription>
                      </DialogHeader>
                      <form action={handleCreateVehicle} className="space-y-4">
                        <input type="hidden" name="customerId" value={customer.id} />
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="vehicle-make">Make</Label>
                            <Input id="vehicle-make" name="make" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="vehicle-model">Model</Label>
                            <Input id="vehicle-model" name="model" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="vehicle-variant">Variant</Label>
                            <Input id="vehicle-variant" name="variant" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="vehicle-plate">License Plate</Label>
                            <Input id="vehicle-plate" name="licensePlate" />
                          </div>
                          <div className="col-span-2 space-y-2">
                            <Label htmlFor="vehicle-paint">Paint Color Code</Label>
                            <Input id="vehicle-paint" name="paintColorCode" />
                          </div>
                        </div>
                        <Button type="submit" className="w-full">
                          Save Vehicle
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
