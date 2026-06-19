'use client';

import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";

const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1660320593205-2994d5dcdc67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBkZXRhaWxpbmd8ZW58MXx8fHwxNzY4MTY5NzExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Luxury Detailing",
    category: "Exterior"
  },
  {
    url: "https://images.unsplash.com/photo-1760137515664-d57956a70672?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjB3YXNoJTIwZGV0YWlsfGVufDF8fHx8MTc2ODIwMDg2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Professional Wash",
    category: "Exterior"
  },
  {
    url: "https://images.unsplash.com/photo-1656077885491-3922185f3932?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBpbnRlcmlvciUyMGNsZWFuaW5nfGVufDF8fHx8MTc2ODE2NzA3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Interior Perfection",
    category: "Interior"
  },
  {
    url: "https://images.unsplash.com/photo-1550660473-7cdf8f407859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBzaGluZXxlbnwxfHx8fDE3NjgyMDA4Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Mirror Shine",
    category: "Paint Correction"
  },
  {
    url: "https://images.unsplash.com/photo-1708805282695-ef186db20192?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBwb2xpc2hpbmd8ZW58MXx8fHwxNzY4MjAwODY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Expert Polishing",
    category: "Paint Correction"
  },
  {
    url: "https://images.unsplash.com/photo-1572359249699-5ced96364f59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBjZXJhbWljJTIwY29hdGluZ3xlbnwxfHx8fDE3NjgyMDE1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Ceramic Coating",
    category: "Protection"
  },
  {
    url: "https://images.unsplash.com/photo-1761934658112-80095148fe87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjB3YXh8ZW58MXx8fHwxNzY4MjAxNTc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Premium Wax",
    category: "Protection"
  },
  {
    url: "https://images.unsplash.com/photo-1605437241278-c1806d14a4d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBkZXRhaWxpbmclMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzY4MTk0OTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Professional Care",
    category: "Full Detail"
  },
  {
    url: "https://images.unsplash.com/photo-1731741117701-3f4d978c8e91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBwYWludCUyMHByb3RlY3Rpb258ZW58MXx8fHwxNzY4MjAxNTc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Paint Protection",
    category: "Protection"
  }
];

const categories = ["All", "Exterior", "Interior", "Paint Correction", "Protection", "Full Detail"];

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredImages = selectedCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const currentImage = filteredImages[currentImageIndex] ?? filteredImages[0];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <section className="bg-black py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center sm:mb-12 md:mb-16">
          <span className="mb-4 inline-block rounded-sm border border-yellow-500/30 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-yellow-500 sm:mb-6 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.3em]">
            Our Work
          </span>
          <h2 className="mb-4 text-3xl text-white sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Gallery
          </h2>
          <p className="mx-auto mb-6 max-w-2xl text-base text-gray-400 sm:mb-8 sm:text-lg">
            See the transformation. Browse our portfolio of recent detailing projects.
          </p>

          <div className="-mx-1 flex flex-wrap justify-center gap-2 px-1 sm:gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentImageIndex(0);
                }}
                className={`rounded-full px-3 py-1.5 text-xs transition-all duration-300 sm:px-5 sm:py-2 sm:text-sm ${
                  selectedCategory === category
                    ? 'bg-red-600 text-white'
                    : 'bg-zinc-900 text-gray-400 hover:bg-zinc-800 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {currentImage && (
          <div className="relative mx-auto mb-8 max-w-4xl sm:mb-12">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg sm:aspect-video">
              <ImageWithFallback 
                src={currentImage.url}
                alt={currentImage.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8">
                <span className="mb-1 inline-block rounded-full bg-red-600 px-2.5 py-0.5 text-[10px] text-white sm:mb-2 sm:px-3 sm:py-1 sm:text-xs">
                  {currentImage.category}
                </span>
                <h3 className="text-lg text-white sm:text-2xl md:text-3xl">{currentImage.title}</h3>
              </div>
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={prevImage}
              className="absolute left-2 top-1/2 h-9 w-9 -translate-y-1/2 border-white/20 bg-black/50 text-white hover:bg-black/70 sm:left-4 sm:h-10 sm:w-10 md:h-12 md:w-12"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextImage}
              className="absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 border-white/20 bg-black/50 text-white hover:bg-black/70 sm:right-4 sm:h-10 sm:w-10 md:h-12 md:w-12"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
            </Button>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {filteredImages.map((image, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentImageIndex(index)}
              className={`group relative aspect-square overflow-hidden rounded-lg ${
                index === currentImageIndex ? 'ring-2 ring-red-600 sm:ring-4' : ''
              }`}
            >
              <ImageWithFallback 
                src={image.url}
                alt={image.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="p-2 sm:p-4">
                  <span className="text-xs text-white sm:text-sm">{image.title}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
