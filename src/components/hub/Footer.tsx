"use client";

import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative w-full bg-[#CC0000] text-white py-12 md:py-20 px-6 md:px-10 lg:px-12 selection:bg-white selection:text-[#CC0000] overflow-hidden">
      
      {/* 1. TOP TICKER - Replace ticker text with your own services/keywords */}
      <div className="absolute top-0 left-0 w-full overflow-hidden border-b border-white/20 py-2 bg-black/5 z-0">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="whitespace-nowrap flex gap-10"
        >
          {[1, 2, 3, 4, 5].map((i) => (
            <span key={i} className="font-mono text-[9px] uppercase tracking-[0.5em] opacity-30">
              YOUR SERVICE ONE // YOUR SERVICE TWO // YOUR SERVICE THREE // YOUR SERVICE FOUR // YOUR SERVICE FIVE //
            </span>
          ))}
        </motion.div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-12 gap-y-12 lg:gap-x-0 relative z-10 mt-10">
        
        {/* Left: The Logo Column with Radar Spin */}
        <div className="col-span-12 lg:col-span-6 flex flex-col items-center lg:items-start justify-center">
          <div className="relative group">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 border border-dashed border-white/20 rounded-full group-hover:border-white/50 transition-colors" 
            />
            {/* Replace with your logo */}
            <img 
              src="/logo/placeholder-logo.png" 
              alt="Logo" 
              className="w-32 h-32 md:w-48 md:h-48 lg:w-56 lg:h-56 object-contain rounded-full bg-white relative z-10 shadow-2xl"
            />
          </div>
          {/* Replace with your HQ info */}
          <div className="mt-8 font-mono text-[10px] tracking-[0.3em] opacity-60 uppercase text-center lg:text-left">
            Unit_01 // Global_HQ <br />
            Est_2024 // YOUR_CITY
          </div>
        </div>

        {/* Right: Navigation & Links */}
        <div className="col-span-12 lg:col-span-6 grid grid-cols-2 gap-8 md:gap-12">
          
          {/* Column 1: Main Pages */}
          <div className="flex flex-col gap-5 border-l border-white/20 pl-6 md:pl-10">
            <span className="font-mono text-[9px] uppercase opacity-40 tracking-widest mb-2">Navigation</span>
            <FooterLink label="About" />
            <FooterLink label="Services" />
            <FooterLink label="Projects" />
            <FooterLink label="Clients" />
            <div className="mt-auto pt-12">
                <FooterLink label="FAQ" />
            </div>
          </div>

          {/* Column 2: Social & Contact */}
          <div className="flex flex-col gap-5 border-l border-white/20 pl-6 md:pl-10">
            <span className="font-mono text-[9px] uppercase opacity-40 tracking-widest mb-2">Systems</span>
            <FooterLink label="Careers" />
            <FooterLink label="Blog" />
            <FooterLink label="Contact" />
            
            <div className="mt-auto pt-12 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] uppercase opacity-60">Comm_Link</span>
                {/* Replace with your phone number */}
                <span className="font-mono text-xs md:text-sm font-bold tracking-tighter">+1-000-000-0000</span>
              </div>
              
              <div className="relative max-w-50 group">
                <input 
                  type="email" 
                  placeholder="Connect email..." 
                  className="bg-transparent border-b border-white/40 group-focus-within:border-white py-2 w-full font-mono text-xs outline-none placeholder:text-white/30 placeholder:uppercase transition-colors"
                />
                <motion.button 
                  whileHover={{ x: 5 }}
                  className="absolute right-0 bottom-2 text-lg"
                >
                  →
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div className="max-w-xs">
          {/* Replace with your legal name and description */}
          <div className="font-mono text-[9px] uppercase tracking-widest opacity-80 leading-relaxed">
            © 2026. Your Brand Name, Inc. <br />
            Your tagline or legal description. <br />
            System_Status: <span className="text-white animate-pulse">Online</span>
          </div>
        </div>
        
        <div className="flex gap-12">
            <div className="flex flex-col gap-2">
              <FooterLink label="Facebook" small />
              <FooterLink label="Instagram" small />
              <FooterLink label="LinkedIn" small />
              <FooterLink label="X" small />
            </div>
            <div className="flex flex-col gap-2 text-right">
              <FooterLink label="Privacy Policy" small />
              <FooterLink label="Terms and Conditions" small />
              <div className="mt-4 flex flex-col items-end">
                <span className="font-mono text-[8px] uppercase opacity-40">Dev_Log: v1.0.0</span>
                {/* Replace with your studio name or remove */}
                <span className="font-mono text-[8px] uppercase opacity-60 font-bold tracking-widest">Your_Studio</span>
              </div>
            </div>
        </div>
      </div>

      {/* Grid line accents */}
      <div className="absolute top-0 right-[25%] w-px h-full bg-white/5 pointer-events-none" />
      <div className="absolute top-0 left-[8.33%] w-px h-full bg-white/5 pointer-events-none" />
    </footer>
  );
};

// Sub-component for clean links with "Bracket" effect on hover
const FooterLink = ({ label, small = false }: { label: string; small?: boolean }) => (
  <motion.a
    href="#"
    whileHover={{ x: 8 }}
    className={`group relative font-mono uppercase tracking-wider transition-colors cursor-pointer flex items-center ${small ? 'text-[9px]' : 'text-xs md:text-sm'}`}
  >
    <span className="opacity-0 group-hover:opacity-100 transition-opacity mr-2 text-black">
      [
    </span>
    <span className="hover:text-black">
      {label}
    </span>
    <span className="opacity-0 group-hover:opacity-100 transition-opacity ml-2 text-black">
      ]
    </span>
  </motion.a>
);

export default Footer;