'use client';

import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Droplets, Sparkles, ShieldCheck, Wind, Gem, Palette, Check } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const services = [
  {
    icon: Droplets,
    title: "Exterior Detailing",
    description: "Complete exterior wash, clay bar treatment, machine polish, and premium wax protection.",
    features: ["Hand Wash", "Clay Bar Treatment", "Machine Polish", "Wax Protection"],
    price: "From $129",
    image: "https://images.unsplash.com/photo-1760137515664-d57956a70672?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjB3YXNoJTIwZGV0YWlsfGVufDF8fHx8MTc2ODIwMDg2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    icon: Sparkles,
    title: "Interior Detailing",
    description: "Deep cleaning of all surfaces, leather conditioning, carpet extraction, and odor elimination.",
    features: ["Vacuum & Shampoo", "Leather Treatment", "Dashboard Care", "Odor Removal"],
    price: "From $149",
    image: "https://images.unsplash.com/photo-1656077885491-3922185f3932?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBpbnRlcmlvciUyMGNsZWFuaW5nfGVufDF8fHx8MTc2ODE2NzA3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    icon: ShieldCheck,
    title: "Ceramic Coating",
    description: "Advanced nano-ceramic coating providing years of protection with incredible hydrophobic properties.",
    features: ["9H Hardness", "UV Protection", "5 Year Warranty", "Hydrophobic"],
    price: "From $799",
    image: "https://images.unsplash.com/photo-1572359249699-5ced96364f59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBjZXJhbWljJTIwY29hdGluZ3xlbnwxfHx8fDE3NjgyMDE1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    icon: Wind,
    title: "Paint Correction",
    description: "Multi-stage machine polishing to remove swirls, scratches, and oxidation for mirror finish.",
    features: ["Swirl Removal", "Scratch Removal", "Paint Restoration", "Mirror Finish"],
    price: "From $499",
    image: "https://images.unsplash.com/photo-1708805282695-ef186db20192?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBwb2xpc2hpbmd8ZW58MXx8fHwxNzY4MjAwODY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    icon: Gem,
    title: "Premium Package",
    description: "Our most comprehensive service combining interior, exterior, and protection services.",
    features: ["Full Interior/Exterior", "Paint Correction", "Ceramic Coating", "Engine Bay"],
    price: "From $1,299",
    image: "https://images.unsplash.com/photo-1660320593205-2994d5dcdc67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBkZXRhaWxpbmd8ZW58MXx8fHwxNzY4MTY5NzExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  },
  {
    icon: Palette,
    title: "Add-On Services",
    description: "Specialized treatments including headlight restoration, engine detailing, and more.",
    features: ["Headlight Resto", "Engine Bay Detail", "Pet Hair Removal", "Tar Removal"],
    price: "From $49",
    image: "https://images.unsplash.com/photo-1605437241278-c1806d14a4d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBkZXRhaWxpbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzY4MTk0OTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
  }
];

export function Services() {
  return (
    <section id="services" className="bg-zinc-950 py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-12 md:mb-16">
          <span className="mb-4 inline-block rounded-sm border border-yellow-500/30 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-yellow-500 sm:mb-6 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.3em]">
            What We Offer
          </span>
          <h2 className="mb-4 text-3xl text-white sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Our Services
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-lg">
            Professional car care services designed to restore, protect, and enhance your vehicle's appearance.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="group overflow-hidden border-zinc-800 bg-black transition-all duration-300 hover:border-red-600"
              >
                <div className="relative h-40 overflow-hidden sm:h-44 md:h-48">
                  <ImageWithFallback 
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  <div className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-600 sm:right-4 sm:top-4 sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5 text-white sm:h-6 sm:w-6" />
                  </div>
                </div>
                <CardContent className="p-4 sm:p-5 md:p-6">
                  <h3 className="mb-2 text-xl text-white sm:mb-3 sm:text-2xl">{service.title}</h3>
                  <p className="mb-3 text-sm leading-relaxed text-gray-400 sm:mb-4">{service.description}</p>
                  
                  <ul className="mb-4 space-y-1.5 sm:mb-6 sm:space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-gray-300 sm:text-sm">
                        <Check className="h-3.5 w-3.5 shrink-0 text-yellow-500 sm:h-4 sm:w-4" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xl text-red-600 sm:text-2xl">{service.price}</span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="w-full border-red-600 text-red-600 hover:bg-red-600 hover:text-white sm:w-auto"
                      onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
