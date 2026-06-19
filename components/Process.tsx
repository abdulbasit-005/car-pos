'use client';

import { Calendar, Car, Sparkles, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Calendar,
    number: "01",
    title: "Book Online",
    description: "Choose your service and schedule a convenient time through our easy online booking system."
  },
  {
    icon: Car,
    number: "02",
    title: "Drop Off Vehicle",
    description: "Bring your car to our facility or take advantage of our pick-up and delivery service."
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Expert Detailing",
    description: "Our certified professionals work their magic using premium products and proven techniques."
  },
  {
    icon: CheckCircle,
    number: "04",
    title: "Quality Check",
    description: "We perform a thorough inspection to ensure every detail meets our high standards before delivery."
  }
];

export function Process() {
  return (
    <section className="relative overflow-hidden bg-zinc-950 py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgb(255 255 255) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-12 md:mb-16">
          <span className="mb-4 inline-block rounded-sm border border-yellow-500/30 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-yellow-500 sm:mb-6 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.3em]">
            How It Works
          </span>
          <h2 className="mb-4 text-3xl text-white sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Simple Process
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-lg">
            Getting your car detailed with us is easy. Just follow these four simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="absolute left-[calc(50%+2.5rem)] top-12 hidden h-0.5 w-[calc(100%-5rem)] bg-gradient-to-r from-red-600 to-transparent lg:block" />
                )}
                
                <div className="text-center">
                  <div className="relative mb-4 inline-block sm:mb-6">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-red-800 sm:h-28 sm:w-28 lg:h-32 lg:w-32">
                      <Icon className="h-8 w-8 text-white sm:h-10 sm:w-10 lg:h-12 lg:w-12" />
                    </div>
                    <div className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full bg-yellow-500 text-xs text-black sm:h-9 sm:w-9 sm:text-sm">
                      {step.number}
                    </div>
                  </div>
                  
                  <h3 className="mb-2 text-lg text-white sm:mb-3 sm:text-xl">{step.title}</h3>
                  <p className="mx-auto max-w-xs text-sm leading-relaxed text-gray-400 sm:max-w-none sm:text-base">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
