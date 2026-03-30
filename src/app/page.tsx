'use client';
import Hero from '@/components/hub/Hero';
import Brands from '@/components/hub/Brands';
import About from '@/components/hub/about';
import Steps from '@/components/hub/Steps';
import MarqueeHero from '@/components/hub/MarqueeHero';
import Pillars from '@/components/hub/Pillars'; 
import FashionVideoGrid from '@/components/FashionVideoGrid';
import Footer from '@/components/hub/Footer';

export default function Home() {
  return (
    <main className="relative w-full bg-transparent">
      {/* 0. ENGINE */}
  

      {/* 1. HERO */}
      <Hero />

      {/* 2. VENTURES */}
      <Brands />
      <About/>
      <Steps/>
      <MarqueeHero/>
      {/* 3. CAPABILITIES (The handshake/service list) */}
        <FashionVideoGrid />
      <Pillars />
      {/* 4. FOOTER */}
      <Footer />
    </main>
  );
}