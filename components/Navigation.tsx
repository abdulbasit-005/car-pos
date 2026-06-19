'use client';

import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Car, Menu, X, Phone } from "lucide-react";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/95 backdrop-blur-md border-b border-zinc-800 shadow-2xl' 
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between sm:h-20">
          <div
            className="flex min-w-0 cursor-pointer items-center gap-2"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-600 sm:h-10 sm:w-10">
              <Car className="h-5 w-5 text-white sm:h-6 sm:w-6" />
            </div>
            <span className="truncate text-lg text-white sm:text-xl">WaxKing</span>
          </div>

          <div className="hidden items-center gap-6 lg:flex lg:gap-8">
            <a 
              href="#" 
              className="cursor-pointer text-sm uppercase tracking-wider text-gray-300 transition-colors hover:text-yellow-500"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              Home
            </a>
            <a 
              href="#about" 
              className="cursor-pointer text-sm uppercase tracking-wider text-gray-300 transition-colors hover:text-yellow-500"
              onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
            >
              About
            </a>
            <a 
              href="#services" 
              className="cursor-pointer text-sm uppercase tracking-wider text-gray-300 transition-colors hover:text-yellow-500"
              onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}
            >
              Services
            </a>
            <a 
              href="#" 
              className="cursor-pointer text-sm uppercase tracking-wider text-gray-300 transition-colors hover:text-yellow-500"
              onClick={(e) => { e.preventDefault(); scrollToSection('gallery'); }}
            >
              Gallery
            </a>
            <a 
              href="#contact" 
              className="cursor-pointer text-sm uppercase tracking-wider text-gray-300 transition-colors hover:text-yellow-500"
              onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
            >
              Contact
            </a>
          </div>

          <div className="hidden items-center gap-4 lg:flex">
            <div className="flex items-center gap-2 text-gray-300">
              <Phone className="h-4 w-4 text-red-600" />
              <span className="text-sm">(555) 123-4567</span>
            </div>
            <Button 
              className="bg-red-600 text-sm uppercase tracking-wider text-white hover:bg-red-700"
              onClick={() => scrollToSection('contact')}
            >
              Book Now
            </Button>
          </div>

          <button
            type="button"
            className="shrink-0 p-2 text-white lg:hidden"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-zinc-800 bg-black/95 py-4 backdrop-blur-md sm:max-h-[calc(100dvh-5rem)] sm:py-6 lg:hidden">
            <div className="flex flex-col gap-1">
              <a 
                href="#" 
                className="px-4 py-3 text-sm uppercase tracking-wider text-gray-300 transition-colors hover:text-yellow-500"
                onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); setIsMobileMenuOpen(false); }}
              >
                Home
              </a>
              <a 
                href="#about" 
                className="px-4 py-3 text-sm uppercase tracking-wider text-gray-300 transition-colors hover:text-yellow-500"
                onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
              >
                About
              </a>
              <a 
                href="#services" 
                className="px-4 py-3 text-sm uppercase tracking-wider text-gray-300 transition-colors hover:text-yellow-500"
                onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}
              >
                Services
              </a>
              <a 
                href="#" 
                className="px-4 py-3 text-sm uppercase tracking-wider text-gray-300 transition-colors hover:text-yellow-500"
                onClick={(e) => { e.preventDefault(); scrollToSection('gallery'); }}
              >
                Gallery
              </a>
              <a 
                href="#contact" 
                className="px-4 py-3 text-sm uppercase tracking-wider text-gray-300 transition-colors hover:text-yellow-500"
                onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
              >
                Contact
              </a>
              <div className="mt-2 border-t border-zinc-800 px-4 pt-4">
                <div className="mb-4 flex items-center gap-2 text-gray-300">
                  <Phone className="h-4 w-4 text-red-600" />
                  <span className="text-sm">(555) 123-4567</span>
                </div>
                <Button 
                  className="w-full bg-red-600 text-sm uppercase tracking-wider text-white hover:bg-red-700"
                  onClick={() => scrollToSection('contact')}
                >
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
