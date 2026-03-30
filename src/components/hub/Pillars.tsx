"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// --- Hectic Reveal Animation ---
const HecticReveal = ({ text, delay = 0, className = "" }: { text: string; delay?: number, className?: string }) => {
  return (
    <div className={`overflow-visible flex flex-wrap leading-[0.8] whitespace-normal ${className}`}>
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: "110%", skewX: 20 }}
          whileInView={{ y: 0, skewX: 0 }}
          transition={{
            duration: 0.2,
            delay: delay + i * 0.01,
          }}
          viewport={{ once: true }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
};

const Pillars = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Scroll animations for the image
  const xLeft = useTransform(scrollYProgress, [0, 0.4], [-50, 0]);
  const rotateImg = useTransform(scrollYProgress, [0, 0.4], [-4, 0]);
  const scaleImg = useTransform(scrollYProgress, [0, 0.4], [1.1, 1]);

  return (
    <div ref={containerRef} className="bg-[#FF0000] py-20 px-6 lg:px-10 font-mono selection:bg-black selection:text-white flex justify-center">
      
      {/* THE MAIN CARD CONTAINER */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative bg-[#FF0000] w-full max-w-7xl shadow-[0_40px_80px_rgba(0,0,0,0.3)] border-b-4 border-black overflow-hidden z-30"
      >
        
        {/* Upper Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b-2 border-black">
          
          {/* LEFT: Halftone Hero Image */}
          <div className="md:col-span-8 relative min-h-150 border-b-2 md:border-b-0 md:border-r-2 border-black overflow-hidden group">
            {/* Logo Overlay */}
            <div className="absolute top-8 left-8 z-20 flex items-center gap-2 bg-black text-[#FF0000] p-2 border border-black">
               <div className="w-6 h-6 border-2 border-[#FF0000] rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#FF0000] rounded-full" />
               </div>
               <span className="font-bold text-[10px] tracking-tighter uppercase">YOUR BRAND / LOCATION</span>
            </div>

            <motion.div style={{ x: xLeft, rotate: rotateImg, scale: scaleImg }} className="absolute inset-0">
              {/* Halftone Texture Layer */}
              <div 
                className="absolute inset-0 bg-[#FF0000] z-10 mix-blend-screen opacity-90"
                style={{
                  backgroundImage: `radial-gradient(black 1.2px, transparent 0)`,
                  backgroundSize: '4px 4px',
                }}
              />
              
              {/* Base Image Placeholder */}
              <div 
                className="absolute inset-0 bg-cover bg-center grayscale contrast-[2] brightness-75 bg-zinc-800"
                style={{ backgroundImage: 'url("/images/hero-placeholder.jpg")' }}
              />
            </motion.div>
          </div>

          {/* RIGHT: Editorial Content */}
          <div className="md:col-span-4 grid grid-rows-2 text-black">
            <div className="p-8 border-b-2 border-black hover:bg-black hover:text-[#FF0000] transition-all duration-300 cursor-pointer group flex flex-col justify-end">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold mb-4">
                <HecticReveal text="Category 01" />
              </span>
              <HecticReveal 
                text="The Main Feature: Launch Event 2026" 
                delay={0.1}
                className="text-3xl lg:text-4xl leading-[0.9] font-black uppercase italic tracking-tighter"
              />
            </div>

            <div className="p-8 flex flex-col justify-between hover:bg-black hover:text-[#FF0000] transition-all duration-300 cursor-pointer group">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-bold mb-4 block">
                    <HecticReveal text="Category 02" delay={0.2} />
                  </span>
                  <HecticReveal 
                    text="Secondary Headline: Subtitle Details Here" 
                    delay={0.3}
                    className="text-3xl lg:text-4xl leading-[0.9] font-black uppercase italic tracking-tighter"
                  />
                </div>
                <div className="flex justify-between items-center mt-8">
                  <span className="text-xs font-bold">01.01.26</span>
                  <motion.div whileHover={{ x: 5, y: -5 }}>
                      <ArrowIcon />
                  </motion.div>
                </div>
            </div>
          </div>
        </div>

        {/* Lower Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="p-8 border-b-2 md:border-b-0 md:border-r-2 border-black bg-black text-[#FF0000] flex flex-col justify-between min-h-62.5">
             <div>
                <span className="text-[10px] uppercase tracking-[0.2em] opacity-60 mb-8 block">
                  <HecticReveal text="News Feed" />
                </span>
                <HecticReveal 
                  text="Announcement: Latest Brand Updates" 
                  delay={0.1}
                  className="text-3xl lg:text-4xl leading-[0.85] font-black uppercase italic tracking-tighter max-w-sm"
                />
             </div>
             <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF0000]/50 animate-pulse">Live Update // Info</span>
          </div>

          <div className="p-8 text-black hover:bg-black hover:text-[#FF0000] transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-62.5">
             <div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold mb-8 block">
                  <HecticReveal text="Socials" />
                </span>
                <HecticReveal 
                  text="Follow the Journey: New Series Drop" 
                  delay={0.1}
                  className="text-3xl lg:text-4xl leading-[0.85] font-black uppercase italic tracking-tighter max-w-sm"
                />
             </div>
             <div className="flex justify-between items-end">
                  <span className="text-xs font-bold uppercase underline underline-offset-4">Learn More</span>
                  <span className="text-xs font-bold tabular-nums">12.25</span>
             </div>
          </div>
        </div>

      </motion.div>
    </div>
  );
};

const ArrowIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square">
    <path d="M7 17L17 7M17 7H7M17 7V17" />
  </svg>
);

export default Pillars;