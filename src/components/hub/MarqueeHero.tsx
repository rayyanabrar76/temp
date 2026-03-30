"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const marqueeText = "YOUR-BRAND — ";

// --- Mobile version (100% inline styles) ---
const MobileMarqueeHero: React.FC = () => {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        paddingTop: "3rem",
        paddingBottom: "3rem",
        backgroundColor: "#ffffff",
        overflow: "hidden",
      }}
    >
      {/* Red Pill */}
      <div
        style={{
          position: "relative",
          width: "96%",
          margin: "0 auto",
          minHeight: "70vh",
          backgroundColor: "#CC0000",
          borderRadius: "60px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          boxShadow: "0 25px 50px rgba(0,0,0,0.25)",
        }}
      >
        {/* Marquee */}
        <div style={{ overflow: "hidden", padding: "2.5rem 0", whiteSpace: "nowrap" }}>
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "-50%" }}
            transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
            style={{ display: "inline-flex" }}
          >
            <span
              style={{
                fontFamily: "'Bebas Neue', 'Arial Black', Arial, sans-serif",
                fontSize: "28vw",
                lineHeight: 1,
                color: "#ffffff",
                textTransform: "uppercase",
                letterSpacing: "-0.03em",
                paddingRight: "1rem",
              }}
            >
              {marqueeText}{marqueeText}
            </span>
            <span
              style={{
                fontFamily: "'Bebas Neue', 'Arial Black', Arial, sans-serif",
                fontSize: "28vw",
                lineHeight: 1,
                color: "#ffffff",
                textTransform: "uppercase",
                letterSpacing: "-0.03em",
                paddingRight: "1rem",
              }}
            >
              {marqueeText}{marqueeText}
            </span>
          </motion.div>
        </div>

        {/* Description */}
        <div style={{ padding: "0 2.5rem 5rem" }}>
          <p
            style={{
              fontFamily: "monospace",
              color: "#ffffff",
              fontSize: "1.1rem",
              lineHeight: 1.1,
              textTransform: "uppercase",
              letterSpacing: "-0.01em",
              margin: 0,
            }}
          >
            We build and manage multi-brand ventures —{" "}
            when it comes to brand strategy, operations,{" "}
            launch support, or growth, you&apos;ve come to the{" "}
            right place.
          </p>
        </div>

        {/* Halftone overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.1,
            pointerEvents: "none",
            backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "6px 6px",
          }}
        />
      </div>
    </section>
  );
};

// --- Desktop version (original untouched) ---
const DesktopMarqueeHero: React.FC = () => {
  return (
    <section className="relative w-full py-12 bg-white overflow-hidden">
      <div className="relative w-[96%] mx-auto min-h-[70vh] bg-[#CC0000] rounded-[120px] overflow-hidden flex flex-col justify-center shadow-2xl">

        <div className="flex whitespace-nowrap overflow-hidden py-10">
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "-50%" }}
            transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
            className="flex pr-4"
          >
            <span className="font-bebas text-[22vw] leading-none text-white uppercase tracking-tighter">
              {marqueeText}{marqueeText}
            </span>
            <span className="font-bebas text-[22vw] leading-none text-white uppercase tracking-tighter">
              {marqueeText}{marqueeText}
            </span>
          </motion.div>
        </div>

        <div className="px-20 pb-20 self-center lg:self-start lg:ml-[25%] lg:-mt-10 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="font-mono text-white text-3xl lg:text-[2vw] leading-[1.1] uppercase tracking-tight">
              We build and manage multi-brand ventures — <br />
              when it comes to brand strategy, operations, <br />
              launch support, or growth, you&apos;ve come to the <br />
              right place.
            </p>
          </motion.div>
        </div>

        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`,
            backgroundSize: "6px 6px",
          }}
        />
      </div>
    </section>
  );
};

const MarqueeHero: React.FC = () => {
  // Fix 1: Default to true (mobile)
  const [isMobile, setIsMobile] = useState(true);

  // Fix 3: No mounted gate
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Fix 2: Fully separate mobile component with 100% inline styles
  return isMobile ? <MobileMarqueeHero /> : <DesktopMarqueeHero />;
};

export default MarqueeHero;