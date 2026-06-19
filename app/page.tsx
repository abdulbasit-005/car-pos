import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Pricing } from "@/components/Pricing";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-black">
      <Navigation />
      <Hero />
      <Features />
      <About />
      <Services />
      <Process />
      <Pricing />
      <div id="gallery">
        <Gallery />
      </div>
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
