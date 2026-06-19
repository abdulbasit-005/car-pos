'use client';

import { Shield, Award, Clock, ThumbsUp, Users, Sparkles } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Certified Professionals",
    description: "Our team consists of trained and certified detailing experts."
  },
  {
    icon: Award,
    title: "Premium Products",
    description: "We use only the highest quality products and equipment."
  },
  {
    icon: Clock,
    title: "Fast Service",
    description: "Quick turnaround times without compromising quality."
  },
  {
    icon: ThumbsUp,
    title: "Satisfaction Guarantee",
    description: "100% satisfaction guaranteed or we'll make it right."
  },
  {
    icon: Users,
    title: "15+ Years Experience",
    description: "Over a decade of trusted automotive care services."
  },
  {
    icon: Sparkles,
    title: "Attention to Detail",
    description: "Meticulous care given to every inch of your vehicle."
  }
];

export function Features() {
  return (
    <section className="bg-black py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-12 md:mb-16">
          <span className="mb-4 inline-block rounded-sm border border-yellow-500/30 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-yellow-500 sm:mb-6 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.3em]">
            Why Choose Us
          </span>
          <h2 className="mb-4 text-3xl text-white sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            The WaxKing Difference
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-lg">
            We're committed to delivering exceptional results and unmatched customer service.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="group rounded-lg border border-zinc-800 bg-zinc-950 p-5 transition-all duration-300 hover:border-red-600 sm:p-6 md:p-8"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-600/10 transition-colors duration-300 group-hover:bg-red-600 sm:mb-6 sm:h-16 sm:w-16">
                  <Icon className="h-6 w-6 text-red-600 transition-colors duration-300 group-hover:text-white sm:h-8 sm:w-8" />
                </div>
                <h3 className="mb-2 text-lg text-white sm:mb-3 sm:text-xl">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400 sm:text-base">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
