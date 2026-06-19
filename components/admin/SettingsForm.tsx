"use client";

import { updateCapacity } from "@/lib/actions/dashboard";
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
import { FormMessage } from "@/components/admin/FormMessage";
import { useState } from "react";

export function SettingsForm({
  maxVehiclesPerDay,
}: {
  maxVehiclesPerDay: number;
}) {
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  async function handleSubmit(formData: FormData) {
    setMessage(null);
    const result = await updateCapacity(formData);
    if (result.error) {
      setMessageType("error");
      setMessage(result.error);
    } else {
      setMessageType("success");
      setMessage("Capacity updated");
    }
  }

  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Daily Intake Capacity</CardTitle>
        <CardDescription>
          Hard limit enforced by the booking engine
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="maxVehicles">Max Vehicles Per Day</Label>
            <Input
              id="maxVehicles"
              name="maxVehiclesPerDay"
              type="number"
              min={1}
              max={50}
              defaultValue={maxVehiclesPerDay}
              required
            />
          </div>
          <Button type="submit">Save Settings</Button>
          {message && <FormMessage message={message} type={messageType} />}
        </form>
      </CardContent>
    </Card>
  );
}
