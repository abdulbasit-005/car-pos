"use client";

import { useState } from "react";
import { createInquiryFromAdmin } from "@/lib/actions/inquiries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { InquiryChannel } from "@/lib/constants";
import { FormMessage } from "@/components/admin/FormMessage";

export function CreateInquiryForm() {
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [channel, setChannel] = useState<string>(InquiryChannel.PHONE);

  async function handleSubmit(formData: FormData) {
    setMessage(null);
    const result = await createInquiryFromAdmin(formData);
    if (result.error) {
      setMessageType("error");
      setMessage(result.error);
    } else {
      setMessageType("success");
      setMessage("Inquiry logged successfully");
      (document.getElementById("inquiry-form") as HTMLFormElement)?.reset();
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Log New Inquiry</CardTitle>
        <CardDescription>Capture phone, WhatsApp, or walk-in leads</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="inquiry-form" action={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="inquiry-name">Name</Label>
            <Input id="inquiry-name" name="name" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="inquiry-phone">Phone</Label>
            <Input id="inquiry-phone" name="phone" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="inquiry-email">Email</Label>
            <Input id="inquiry-email" name="email" type="email" />
          </div>
          <div className="space-y-2">
            <Label>Channel</Label>
            <input type="hidden" name="channel" value={channel} />
            <Select value={channel} onValueChange={setChannel}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={InquiryChannel.WEB}>Web</SelectItem>
                <SelectItem value={InquiryChannel.PHONE}>Phone</SelectItem>
                <SelectItem value={InquiryChannel.WHATSAPP}>WhatsApp</SelectItem>
                <SelectItem value={InquiryChannel.WALK_IN}>Walk-in</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="inquiry-service">Service Request</Label>
            <Input id="inquiry-service" name="serviceRequest" required />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="inquiry-notes">Notes</Label>
            <Textarea id="inquiry-notes" name="message" />
          </div>
          <div className="space-y-3 sm:col-span-2">
            <Button type="submit">Log Inquiry</Button>
            {message && <FormMessage message={message} type={messageType} />}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
