'use client';

import { Facebook, Instagram, Twitter, Youtube, Car, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 md:py-16 lg:px-8">
        <div className="mb-8 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-12 lg:mb-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 sm:h-10 sm:w-10">
                <Car className="h-5 w-5 text-white sm:h-6 sm:w-6" />
              </div>
              <span className="text-xl text-white sm:text-2xl">WaxKing</span>
            </div>
            <p className="mb-5 max-w-sm text-sm leading-relaxed text-gray-400 sm:mb-6 sm:text-base">
              Professional automotive detailing services delivering showroom-quality results since 2010.
            </p>
            <div className="flex gap-2 sm:gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 transition-colors hover:bg-red-600 group sm:h-10 sm:w-10">
                  <Icon className="h-4 w-4 text-gray-400 group-hover:text-white sm:h-5 sm:w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs uppercase tracking-wider text-white sm:mb-6 sm:text-sm">Quick Links</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li><a href="#" className="text-sm text-gray-400 transition-colors hover:text-yellow-500 sm:text-base">Home</a></li>
              <li><a href="#about" className="text-sm text-gray-400 transition-colors hover:text-yellow-500 sm:text-base">About Us</a></li>
              <li><a href="#services" className="text-sm text-gray-400 transition-colors hover:text-yellow-500 sm:text-base">Services</a></li>
              <li><a href="#gallery" className="text-sm text-gray-400 transition-colors hover:text-yellow-500 sm:text-base">Gallery</a></li>
              <li><a href="#contact" className="text-sm text-gray-400 transition-colors hover:text-yellow-500 sm:text-base">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs uppercase tracking-wider text-white sm:mb-6 sm:text-sm">Our Services</h3>
            <ul className="space-y-2 sm:space-y-3">
              {["Exterior Detailing", "Interior Detailing", "Ceramic Coating", "Paint Correction", "Premium Packages"].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-sm text-gray-400 transition-colors hover:text-yellow-500 sm:text-base">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs uppercase tracking-wider text-white sm:mb-6 sm:text-sm">Contact Info</h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-red-600 sm:h-5 sm:w-5" />
                <div>
                  <div className="text-sm text-gray-400 sm:text-base">(555) 123-4567</div>
                  <div className="text-xs text-gray-500 sm:text-sm">Mon-Sat: 8AM - 6PM</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-red-600 sm:h-5 sm:w-5" />
                <div>
                  <div className="break-all text-sm text-gray-400 sm:text-base">info@waxking.com</div>
                  <div className="text-xs text-gray-500 sm:text-sm">24hr response time</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-red-600 sm:h-5 sm:w-5" />
                <div>
                  <div className="text-sm text-gray-400 sm:text-base">123 Auto Drive</div>
                  <div className="text-xs text-gray-500 sm:text-sm">CA 90210, USA</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-6 sm:pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <p className="text-xs text-gray-500 sm:text-sm">
              © 2026 WaxKing Detailing. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-xs sm:gap-6 sm:text-sm">
              <a href="#" className="text-gray-500 transition-colors hover:text-yellow-500">Privacy Policy</a>
              <a href="#" className="text-gray-500 transition-colors hover:text-yellow-500">Terms of Service</a>
              <a href="#" className="text-gray-500 transition-colors hover:text-yellow-500">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
