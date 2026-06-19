'use client';

import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Phone, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] min-h-screen items-center justify-center overflow-hidden pt-16 sm:pt-20">
      <div className="absolute inset-0">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1696581084151-8a038c7dfc83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBjYXIlMjByZWR8ZW58MXx8fHwxNzY4MTIzMjg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
          alt="Luxury sports car"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/75 to-black/60 sm:bg-gradient-to-r sm:from-black/95 sm:via-black/80 sm:to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-4 inline-block sm:mb-6">
            <span className="rounded-sm border border-yellow-500/30 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-yellow-500 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.3em]">
              Premium Car Care Services
            </span>
          </div>
          <h1 className="mb-4 text-3xl leading-tight tracking-tight text-white sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl">
            Professional
            <span className="block text-red-600 italic">Car Detailing</span>
            <span className="block">Excellence</span>
          </h1>
          <p className="mb-6 max-w-xl text-base leading-relaxed text-gray-300 sm:mb-8 sm:text-lg md:text-xl">
            Experience unparalleled automotive care with our premium detailing services. 
            We bring your vehicle back to showroom condition.
          </p>
          <div className="mb-8 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:gap-4">
            <Button 
              size="lg"
              className="w-full bg-red-600 px-6 py-5 text-sm uppercase tracking-wider text-white hover:bg-red-700 sm:w-auto sm:px-8 sm:py-6 sm:text-base"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get A Quote
            </Button>
            <Button 
              size="lg"
              variant="outline" 
              className="w-full border-2 border-white px-6 py-5 text-sm uppercase tracking-wider  hover:bg-gray-200 hover:text-black sm:w-auto sm:px-8 sm:py-6 sm:text-base"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Our Services
            </Button>
          </div>

          <div className="flex flex-col gap-4 text-white sm:flex-row sm:gap-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-600 sm:h-12 sm:w-12">
                <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-wider text-gray-400 sm:text-xs">Call Us Now</div>
                <div className="text-base sm:text-lg">(555) 123-4567</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-yellow-500 sm:h-12 sm:w-12">
                <MapPin className="h-4 w-4 text-black sm:h-5 sm:w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-wider text-gray-400 sm:text-xs">Visit Us</div>
                <div className="text-base sm:text-lg">123 Auto Drive, CA</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce sm:bottom-8 sm:block">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-yellow-500 p-2">
          <div className="h-1.5 w-1.5 rounded-full bg-yellow-500" />
        </div>
      </div>
    </section>
  );
}
