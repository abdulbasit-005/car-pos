'use client';

import { Award, Clock, Users, Star, Shield, ThumbsUp } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const stats = [
  { icon: Users, value: "10,000+", label: "Happy Clients" },
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: Star, value: "5.0", label: "Average Rating" },
  { icon: Shield, value: "100%", label: "Satisfaction Guarantee" }
];

const certifications = [
  "IDA Certified Detailers",
  "Eco-Friendly Products",
  "Insurance Approved",
  "Premium Equipment"
];

export function About() {
  return (
    <section id="about" className="bg-zinc-950 py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative pb-12 sm:pb-16 lg:pb-0">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4">
                <div className="aspect-square overflow-hidden rounded-lg">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1656876135194-9f40610bd58a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvJTIwZGV0YWlsaW5nJTIwc2hvcHxlbnwxfHx8fDE3NjgyMDE1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Detailing Shop"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-square overflow-hidden rounded-lg">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1605437241278-c1806d14a4d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBkZXRhaWxpbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzY4MTk0OTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Professional Detailing"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-6 space-y-3 sm:mt-12 sm:space-y-4">
                <div className="aspect-square overflow-hidden rounded-lg">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1761934658112-80095148fe87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjB3YXh8ZW58MXx8fHwxNzY4MjAxNTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Car Waxing"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-square overflow-hidden rounded-lg">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1760689043810-d6eefaf80dab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2ZWhpY2xlJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY4MTcwNTk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Luxury Interior"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 right-2 flex h-20 w-20 items-center justify-center rounded-full bg-red-600 p-3 text-center shadow-2xl sm:right-4 sm:h-24 sm:w-24 md:h-28 md:w-28 lg:-bottom-8 lg:-right-8 lg:h-32 lg:w-32">
              <div>
                <div className="text-xl text-white sm:text-2xl lg:text-3xl">15+</div>
                <div className="text-[10px] uppercase text-white sm:text-xs">Years</div>
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <span className="mb-4 inline-block rounded-sm border border-yellow-500/30 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-yellow-500 sm:mb-6 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.3em]">
              About Us
            </span>
            <h2 className="mb-4 text-3xl text-white sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
              Passion Meets Precision
            </h2>
            <p className="mb-4 text-base leading-relaxed text-gray-400 sm:mb-6 sm:text-lg">
              WaxKing has been the premier choice for automotive detailing services since 2010. 
              What started as a passion project has grown into a trusted name among car enthusiasts 
              and luxury vehicle owners.
            </p>
            <p className="mb-6 text-base leading-relaxed text-gray-400 sm:mb-8 sm:text-lg">
              Our team of certified professionals uses only the finest products and cutting-edge 
              techniques to deliver results that exceed expectations. We don't just clean cars—we 
              restore them to their former glory and protect them for years to come.
            </p>

            <div className="mb-6 grid grid-cols-1 gap-3 sm:mb-8 sm:grid-cols-2 sm:gap-4">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-center gap-2">
                  <ThumbsUp className="h-4 w-4 shrink-0 text-yellow-500 sm:h-5 sm:w-5" />
                  <span className="text-sm text-gray-300 sm:text-base">{cert}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div 
                    key={index}
                    className="rounded-lg border border-zinc-800 bg-black p-4 text-center transition-colors duration-300 hover:border-red-600 sm:p-5 md:p-6"
                  >
                    <Icon className="mx-auto mb-2 h-8 w-8 text-red-600 sm:mb-3 sm:h-10 sm:w-10" />
                    <div className="mb-1 text-2xl text-white sm:text-3xl">{stat.value}</div>
                    <div className="text-xs text-gray-400 sm:text-sm">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
