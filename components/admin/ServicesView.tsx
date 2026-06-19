"use client";

import { createService, toggleServiceActive } from "@/lib/actions/services";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { Badge } from "@/components/ui/badge";
import { FormMessage } from "@/components/admin/FormMessage";
import { useState } from "react";

type Service = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category: string | null;
  isActive: boolean;
};

export function ServicesView({ services }: { services: Service[] }) {
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  async function handleCreate(formData: FormData) {
    setMessage(null);
    formData.set("isActive", "true");
    const result = await createService(formData);
    if (result.error) {
      setMessageType("error");
      setMessage(result.error);
    } else {
      setMessageType("success");
      setMessage("Service added");
    }
  }

  async function handleToggle(id: string) {
    const fd = new FormData();
    fd.set("id", id);
    await toggleServiceActive(fd);
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Add Service</CardTitle>
          <CardDescription>Add a new item to the service catalog</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleCreate} className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="service-name">Name</Label>
              <Input id="service-name" name="name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="service-price">Price ($)</Label>
              <Input
                id="service-price"
                name="price"
                type="number"
                step="0.01"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="service-category">Category</Label>
              <Input id="service-category" name="category" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="service-desc">Description</Label>
              <Textarea id="service-desc" name="description" />
            </div>
            <div className="space-y-3 sm:col-span-2">
              <Button type="submit">Add Service</Button>
              {message && <FormMessage message={message} type={messageType} />}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Service</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {services.map((service) => (
              <TableRow key={service.id}>
                <TableCell>
                  <div className="font-medium">{service.name}</div>
                  <div className="text-muted-foreground text-xs">
                    {service.description}
                  </div>
                </TableCell>
                <TableCell>{service.category ?? "—"}</TableCell>
                <TableCell>${service.price.toFixed(2)}</TableCell>
                <TableCell>
                  <Badge variant={service.isActive ? "default" : "secondary"}>
                    {service.isActive ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleToggle(service.id)}
                  >
                    {service.isActive ? "Deactivate" : "Activate"}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
