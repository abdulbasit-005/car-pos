'use client';

import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card, CardContent } from "./ui/card";
import { MapPin, Phone, Mail, Clock, Loader2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

const contactInfo = [
  {
    icon: Phone,
    title: "Call Us",
    detail: "(555) 123-4567",
    subdetail: "Mon-Sat: 8AM - 6PM"
  },
  {
    icon: Mail,
    title: "Email Us",
    detail: "info@waxking.com",
    subdetail: "We reply within 24hrs"
  },
  {
    icon: MapPin,
    title: "Visit Us",
    detail: "123 Auto Drive",
    subdetail: "Detailing District, CA 90210"
  },
  {
    icon: Clock,
    title: "Working Hours",
    detail: "Mon-Sat: 8AM - 6PM",
    subdetail: "Sunday: 10AM - 4PM"
  }
];

type ServiceOption = { id: string; name: string; price: number };

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: ""
  });
  const [services, setServices] = useState<ServiceOption[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/services")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setServices(data);
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);

    const selectedService = services.find((s) => s.id === formData.service);
    const serviceRequest = selectedService
      ? `${selectedService.name} - $${selectedService.price}`
      : formData.service;

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email || undefined,
          phone: formData.phone,
          serviceRequest,
          message: formData.message || undefined,
          channel: "WEB",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setFeedback({ type: "error", text: data.error ?? "Failed to submit request" });
        return;
      }

      setFeedback({
        type: "success",
        text: "Thank you! Your inquiry has been received. We'll contact you within 24 hours.",
      });
      setFormData({ name: "", email: "", phone: "", service: "", message: "" });
    } catch {
      setFeedback({ type: "error", text: "Network error. Please try again or call us directly." });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="bg-black py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-12 md:mb-16">
          <span className="mb-4 inline-block rounded-sm border border-yellow-500/30 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-yellow-500 sm:mb-6 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.3em]">
            Get In Touch
          </span>
          <h2 className="mb-4 text-3xl text-white sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Book Your Appointment
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-lg">
            Ready to transform your vehicle? Fill out the form below and we'll get back to you shortly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2">
            <Card className="border-zinc-800 bg-zinc-950">
              <CardContent className="p-4 sm:p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-wider text-white sm:text-sm">Full Name *</label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="h-11 border-zinc-700 bg-black text-white focus:border-red-600 sm:h-12"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-2 block text-xs uppercase tracking-wider text-white sm:text-sm">Phone Number *</label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="h-11 border-zinc-700 bg-black text-white focus:border-red-600 sm:h-12"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
                    <div>
                      <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-wider text-white sm:text-sm">Email Address *</label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="h-11 border-zinc-700 bg-black text-white focus:border-red-600 sm:h-12"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="service" className="mb-2 block text-xs uppercase tracking-wider text-white sm:text-sm">Select Service *</label>
                      <Select 
                        value={formData.service} 
                        onValueChange={(value) => setFormData({...formData, service: value})}
                        required
                      >
                        <SelectTrigger className="h-11 w-full border-zinc-700 bg-black text-white focus:border-red-600 sm:h-12">
                          <SelectValue placeholder="Choose a service" />
                        </SelectTrigger>
                        <SelectContent className="border-zinc-700 bg-black">
                          {services.length > 0 ? (
                            services.map((service) => (
                              <SelectItem key={service.id} value={service.id}>
                                {service.name} - ${service.price}
                              </SelectItem>
                            ))
                          ) : (
                            <>
                              <SelectItem value="basic">Basic Detail - $149</SelectItem>
                              <SelectItem value="premium">Premium Detail - $299</SelectItem>
                              <SelectItem value="ultimate">Ultimate Detail - $599</SelectItem>
                              <SelectItem value="exterior">Exterior Detailing - $129</SelectItem>
                              <SelectItem value="interior">Interior Detailing - $149</SelectItem>
                              <SelectItem value="ceramic">Ceramic Coating - $799</SelectItem>
                              <SelectItem value="correction">Paint Correction - $499</SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-wider text-white sm:text-sm">Additional Details</label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className="min-h-[120px] resize-y border-zinc-700 bg-black text-white focus:border-red-600 sm:rows-6"
                      placeholder="Tell us about your vehicle and any specific concerns..."
                    />
                  </div>

                  {feedback && (
                    <p className={`text-sm ${feedback.type === "success" ? "text-green-400" : "text-red-400"}`}>
                      {feedback.text}
                    </p>
                  )}
                  
                  <Button 
                    type="submit"
                    disabled={submitting || !formData.service}
                    className="w-full bg-red-600 py-5 text-sm uppercase tracking-wider text-white hover:bg-red-700 sm:py-6 sm:text-base"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Booking Request"
                    )}
                  </Button>
                  
                  <p className="text-center text-xs text-gray-500 sm:text-sm">
                    By submitting this form, you agree to be contacted by our team regarding your booking.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <Card key={index} className="border-zinc-800 bg-zinc-950 transition-colors duration-300 hover:border-red-600">
                  <CardContent className="p-4 sm:p-5 md:p-6">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600 sm:h-12 sm:w-12">
                        <Icon className="h-5 w-5 text-white sm:h-6 sm:w-6" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="mb-1 text-xs uppercase tracking-wider text-white sm:text-sm">{info.title}</h3>
                        <p className="mb-1 text-base text-gray-300 sm:text-lg">{info.detail}</p>
                        <p className="text-xs text-gray-500 sm:text-sm">{info.subdetail}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            <Card className="overflow-hidden border-zinc-800 bg-zinc-950 sm:col-span-2 lg:col-span-1">
              <div className="flex aspect-video items-center justify-center bg-zinc-900">
                <MapPin className="h-10 w-10 text-red-600 sm:h-12 sm:w-12" />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
