'use client';

import { Card, CardContent } from "./ui/card";
import { Star, Quote } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const testimonials = [
  {
    name: "Michael Johnson",
    role: "Tesla Model S Owner",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    rating: 5,
    text: "Absolutely phenomenal service! My Tesla looks better than the day I bought it. The attention to detail is unmatched. Highly recommend the ceramic coating package."
  },
  {
    name: "Sarah Williams",
    role: "BMW 7 Series Owner",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    rating: 5,
    text: "I've tried many detailing services, but WaxKing is in a league of their own. The team is professional, thorough, and the results speak for themselves. Worth every penny!"
  },
  {
    name: "David Chen",
    role: "Porsche 911 Owner",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    rating: 5,
    text: "The paint correction service was incredible. They removed years of swirls and scratches. My Porsche now has a mirror finish. These guys are true artists!"
  },
  {
    name: "Emma Rodriguez",
    role: "Mercedes AMG Owner",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    rating: 5,
    text: "Professional, punctual, and perfectionists. They treated my car with so much care. The interior detailing was outstanding. I'll never go anywhere else!"
  },
  {
    name: "James Wilson",
    role: "Audi R8 Owner",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    rating: 5,
    text: "Best detailing experience I've ever had. The ceramic coating has kept my car looking pristine for months. Excellent customer service and fair pricing."
  },
  {
    name: "Lisa Anderson",
    role: "Range Rover Owner",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop",
    rating: 5,
    text: "Wow! Just wow! They transformed my SUV completely. Even got all the pet hair out of the interior. Super impressed with the level of detail and care."
  }
];

export function Testimonials() {
  return (
    <section className="bg-black py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-12 md:mb-16">
          <span className="mb-4 inline-block rounded-sm border border-yellow-500/30 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-yellow-500 sm:mb-6 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.3em]">
            Testimonials
          </span>
          <h2 className="mb-4 text-3xl text-white sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            What Our Clients Say
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-lg">
            Don't just take our word for it. Here's what our satisfied customers have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="border-zinc-800 bg-zinc-950 transition-all duration-300 hover:border-red-600"
            >
              <CardContent className="p-4 sm:p-5 md:p-6">
                <Quote className="mb-3 h-8 w-8 text-red-600 opacity-50 sm:mb-4 sm:h-10 sm:w-10" />
                
                <div className="mb-3 flex gap-1 sm:mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500 sm:h-5 sm:w-5" />
                  ))}
                </div>

                <p className="mb-4 text-sm italic leading-relaxed text-gray-300 sm:mb-6 sm:text-base">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                <div className="flex items-center gap-3 sm:gap-4">
                  <ImageWithFallback 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="h-10 w-10 shrink-0 rounded-full object-cover sm:h-12 sm:w-12"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-sm text-white sm:text-base">{testimonial.name}</div>
                    <div className="truncate text-xs text-gray-400 sm:text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center sm:mt-12">
          <div className="inline-flex w-full max-w-md flex-col items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-4 sm:max-w-none sm:flex-row sm:gap-2 sm:px-6">
            <div className="flex -space-x-2">
              {testimonials.slice(0, 4).map((t, i) => (
                <ImageWithFallback 
                  key={i}
                  src={t.image}
                  alt={t.name}
                  className="h-8 w-8 rounded-full border-2 border-black object-cover sm:h-10 sm:w-10"
                />
              ))}
            </div>
            <div className="text-center sm:ml-2 sm:text-left">
              <div className="text-sm text-white sm:text-base">Join 10,000+ Happy Customers</div>
              <div className="text-xs text-gray-400 sm:text-sm">5.0 average rating from 2,847 reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
