import { Header } from "@/components/landing/Header";
import { HeroCarousel } from "@/components/landing/HeroCarousel";
import { About } from "@/components/landing/About";
import { NextRace } from "@/components/landing/NextRace";
import { Birthdays } from "@/components/landing/Birthdays";
import { Gallery } from "@/components/landing/Gallery";
import { CommunityCTA } from "@/components/landing/CommunityCTA";
import { Footer } from "@/components/landing/Footer";
import { FloatingWhatsApp } from "@/components/landing/FloatingWhatsApp";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased">
      <Header />
      <main>
        <HeroCarousel />
        <About />
        <NextRace />
        <Birthdays />
        <Gallery />
        <CommunityCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
