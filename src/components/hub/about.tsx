"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// --- Shared Animation Components ---

const StaggeredText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const words = text.split(" ");
  return (
    <div className="flex flex-wrap gap-x-[0.5em] gap-y-0">
      {words.map((word, i) => (
        <div key={i} className="overflow-hidden">
          <motion.span
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            transition={{
              duration: 0.8,
              delay: delay + i * 0.02,
              ease: [0.215, 0.61, 0.355, 1],
            }}
            style={{ display: "inline-block" }}
          >
            {word}
          </motion.span>
        </div>
      ))}
    </div>
  );
};

// --- Desktop version ---
const DesktopAbout: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const sectionClip = useTransform(
    scrollYProgress,
    [0, 0.15, 0.3, 0.8, 1],
    [
      "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
      "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      "inset(0% 0% 0% 0%)",
      "inset(0% 0% 0% 0%)",
      "inset(0% 0% 100% 0%)"
    ]
  );

  const textFill = useTransform(scrollYProgress, [0.25, 0.55], [100, 0]);

  return (
    <motion.section
      ref={containerRef}
      style={{ clipPath: sectionClip, position: 'relative' }}
      className="relative w-full min-h-screen bg-[#CC0000] p-12 md:p-24 flex flex-col justify-center"
    >
      <div
        className="absolute inset-0 opacity-15 z-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "8px 8px",
        }}
      />

      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 0.8, x: 0 }}
        className="relative z-20 flex items-center gap-4 mb-20"
      >
        <div className="w-8 h-8 border border-white rounded-full flex items-center justify-center">
          <motion.div 
            animate={{ rotate: [0, 90] }} 
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="relative w-full h-full flex items-center justify-center"
          >
            <div className="absolute w-px h-1/2 bg-white" />
            <div className="absolute h-px w-1/2 bg-white" />
          </motion.div>
        </div>
        <span className="font-mono text-[10px] text-white tracking-[0.4em] uppercase font-bold">
          YOUR_BRAND_ID // UNIT_02
        </span>
      </motion.div>

      <div className="relative z-10 w-full lg:max-w-[90%] pointer-events-none">
        <div className="relative">
          <h2 className="font-bebas text-[10vw] md:text-[8vw] lg:text-[7.5vw] leading-[0.82] text-white/10 uppercase tracking-tighter">
            Answering all of your <br /> creative-build needs. <br />
            Our team supports <br /> scaling and strategy.
          </h2>
          <motion.h2
            style={{
              clipPath: useTransform(textFill, (v) => `inset(0 ${v}% 0 0)`)
            }}
            className="absolute top-0 left-0 font-bebas text-[10vw] md:text-[8vw] lg:text-[7.5vw] leading-[0.82] text-white uppercase tracking-tighter"
          >
            Answering all of your <br /> creative-build needs. <br />
            Our team supports <br /> scaling and strategy.
          </motion.h2>
        </div>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row justify-end items-start gap-10 md:gap-20 w-full mt-24">
        <div className="max-w-xs">
          <div className="font-mono text-[10px] leading-relaxed text-white/80 uppercase tracking-widest">
            <StaggeredText text="FROM THE FIRST CONCEPT TO GLOBAL LAUNCH, WE ARE BY YOUR SIDE—HELPING YOU SHAPE IDENTITY, OPERATIONS, CONTENT, AND WHATEVER ELSE YOUR VENTURE REQUIRES." />
          </div>
        </div>

        <div className="max-w-[320px] border-l border-white/20 pl-6">
          <div className="font-mono text-[10px] leading-relaxed text-white uppercase tracking-widest font-bold">
            <StaggeredText delay={0.4} text="PARTNERING WITH INDUSTRY LEADERS AND INNOVATIVE BRANDS, WE DELIVER A STREAMLINED, START-TO-FINISH APPROACH—FROM CONCEPT AND POSITIONING TO SCALE." />
          </div>
        </div>
      </div>

      <motion.div 
        initial={{ height: 0 }}
        whileInView={{ height: 192 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px bg-white/20" 
      />
      <div className="absolute top-1/2 right-10 -translate-y-1/2 font-mono text-[8px] text-white/20 [writing-mode:vertical-lr] tracking-[1em]">
        LOC_REF: 00.0000° N, 00.0000° W
      </div>
    </motion.section>
  );
};

// --- Mobile version ---
const MobileAbout: React.FC = () => {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100dvh",
        backgroundColor: "#CC0000",
        padding: "5rem 1.5rem 3rem",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        gap: "3rem",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.1,
          zIndex: 0,
          pointerEvents: "none",
          backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
          backgroundSize: "8px 8px",
        }}
      />

      <div style={{ position: "relative", zIndex: 10, display: "flex", alignItems: "center", gap: "1rem", opacity: 0.8 }}>
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          style={{
            width: "2rem", height: "2rem", border: "1px solid white",
            borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
            position: "relative",
          }}>
          <div style={{ position: "absolute", width: "1px", height: "100%", backgroundColor: "white", transform: "rotate(45deg)" }} />
          <div style={{ position: "absolute", width: "1px", height: "100%", backgroundColor: "white", transform: "rotate(-45deg)" }} />
        </motion.div>
        <span style={{
          fontFamily: "monospace", fontSize: "9px", color: "white",
          letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: "bold",
        }}>
          YOUR_BRAND_ID // UNIT_02
        </span>
      </div>

      <div style={{ position: "relative", zIndex: 10 }}>
        <motion.h2 
          initial={{ x: -20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "circOut" }}
          style={{
            fontFamily: "'Bebas Neue', 'Arial Black', Arial, sans-serif",
            fontSize: "13vw",
            lineHeight: 0.85,
            color: "#ffffff",
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
            margin: 0,
            padding: 0,
          }}
        >
          Answering all of your <br /> creative-build needs. <br />
          Our team supports <br /> scaling and strategy.
        </motion.h2>
      </div>

      <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", gap: "2rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 0.8, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p style={{
            fontFamily: "monospace", fontSize: "10px", lineHeight: 1.6,
            color: "#ffffff", textTransform: "uppercase",
            letterSpacing: "0.1em", margin: 0,
          }}>
            FROM THE FIRST CONCEPT TO GLOBAL LAUNCH, 
            WE ARE BY YOUR SIDE—HELPING YOU 
            SHAPE IDENTITY, OPERATIONS, 
            CONTENT, AND WHATEVER ELSE YOUR 
            VENTURE REQUIRES.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{ borderLeft: "1px solid rgba(255,255,255,0.3)", paddingLeft: "1rem" }}
        >
          <p style={{
            fontFamily: "monospace", fontSize: "10px", lineHeight: 1.6,
            color: "#ffffff", textTransform: "uppercase",
            letterSpacing: "0.1em", fontWeight: "bold", margin: 0,
          }}>
            PARTNERING WITH INDUSTRY LEADERS AND 
            INNOVATIVE BRANDS, WE DELIVER A 
            STREAMLINED, START-TO-FINISH APPROACH 
            —FROM CONCEPT AND POSITIONING TO 
            LAUNCH AND SCALE.
          </p>
        </motion.div>
      </div>

      <div style={{
        position: "absolute", bottom: "1.5rem", right: "1rem",
        fontFamily: "monospace", fontSize: "8px", color: "rgba(255,255,255,0.2)",
        writingMode: "vertical-lr", letterSpacing: "0.8em",
      }}>
        LOC_REF: 00.0000° N, 00.0000° W
      </div>

      <motion.div 
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        style={{
          position: "absolute", bottom: 0, left: "50%", transformOrigin: "bottom",
          width: "1px", height: "3rem", backgroundColor: "rgba(255,255,255,0.2)",
        }} 
      />
    </section>
  );
};

const About: React.FC = () => {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isMobile ? <MobileAbout /> : <DesktopAbout />;
};

export default About;