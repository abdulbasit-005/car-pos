'use client';

import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Check, Star } from "lucide-react";

const pricingPlans = [
  {
    name: "Basic Detail",
    price: "149",
    popular: false,
    description: "Perfect for regular maintenance and quick refreshes",
    features: [
      "Exterior Hand Wash",
      "Interior Vacuum",
      "Window Cleaning",
      "Tire Shine",
      "Basic Wax Protection",
      "Air Freshener"
    ]
  },
  {
    name: "Premium Detail",
    price: "299",
    popular: true,
    description: "Our most popular comprehensive detailing package",
    features: [
      "Everything in Basic",
      "Clay Bar Treatment",
      "Machine Polish",
      "Deep Interior Clean",
      "Leather Conditioning",
      "Engine Bay Clean",
      "Headlight Restoration",
      "Ceramic Spray Sealant"
    ]
  },
  {
    name: "Ultimate Detail",
    price: "599",
    popular: false,
    description: "The ultimate treatment for perfection seekers",
    features: [
      "Everything in Premium",
      "Paint Correction",
      "Ceramic Coating (1 Year)",
      "Full Interior Extraction",
      "Trunk Detailing",
      "Door Jamb Cleaning",
      "Wheel Coating",
      "6 Month Warranty"
    ]
  }
];

export function Pricing() {
  return (
    <section className="bg-zinc-950 py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-12 md:mb-16">
          <span className="mb-4 inline-block rounded-sm border border-yellow-500/30 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-yellow-500 sm:mb-6 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.3em]">
            Pricing Plans
          </span>
          <h2 className="mb-4 text-3xl text-white sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Choose Your Package
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-lg">
            Transparent pricing with no hidden fees. All packages include a satisfaction guarantee.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {pricingPlans.map((plan, index) => (
            <Card 
              key={index}
              className={`relative border-2 bg-black transition-all duration-300 ${
                plan.popular 
                  ? 'border-red-600 md:scale-105' 
                  : 'border-zinc-800 hover:border-zinc-700'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 sm:-top-4">
                  <div className="flex items-center gap-1 rounded-full bg-red-600 px-3 py-1 text-xs text-white sm:px-4 sm:text-sm">
                    <Star className="h-3.5 w-3.5 fill-white sm:h-4 sm:w-4" />
                    Most Popular
                  </div>
                </div>
              )}
              
              <CardContent className="p-5 sm:p-6 md:p-8">
                <h3 className="mb-2 text-xl text-white sm:text-2xl">{plan.name}</h3>
                <p className="mb-4 text-sm text-gray-400 sm:mb-6">{plan.description}</p>
                
                <div className="mb-4 sm:mb-6">
                  <span className="text-4xl text-white sm:text-5xl">${plan.price}</span>
                  <span className="ml-2 text-sm text-gray-400 sm:text-base">/ vehicle</span>
                </div>

                <Button 
                  className={`mb-6 w-full sm:mb-8 ${
                    plan.popular
                      ? 'bg-red-600 text-white hover:bg-red-700'
                      : 'border border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800'
                  }`}
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Book This Package
                </Button>

                <ul className="space-y-2 sm:space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-300 sm:gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow-500 sm:h-5 sm:w-5" />
                      <span className="text-xs sm:text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center sm:mt-12">
          <p className="px-4 text-sm text-gray-400 sm:text-base">
            Need a custom package?{" "}
            <button
              type="button"
              className="text-red-600 hover:text-red-500"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact us
            </button>{" "}
            for a personalized quote.
          </p>
        </div>
      </div>
    </section>
  );
}
