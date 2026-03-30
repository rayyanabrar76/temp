"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";

// --- Shared Grid Background Style ---
const gridBackgroundStyle = {
  backgroundColor: "#F7F7F7",
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect x='0' y='0' width='100' height='100' rx='30' fill='none' stroke='%23000' stroke-width='2.5'/%3E%3C/svg%3E")`,
  backgroundSize: "140px 140px",
  backgroundPosition: "center",
};

// --- Mobile Card Component with Viewport Animation ---
const MobileCard = ({ title, num, text, index }: { title: string, num: string, text: string, index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{
        backgroundColor: "#ffffff",
        padding: "2rem",
        boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
        borderBottom: "4px solid #000000",
        width: "100%",
        zIndex: index,
      }}
    >
      <div
        style={{
          display: "flex", justifyContent: "space-between", alignItems: "flex-start",
          marginBottom: "1.5rem", borderBottom: "1px solid rgba(0,0,0,0.1)", paddingBottom: "1rem",
        }}
      >
        <h3 style={{ fontFamily: "'Bebas Neue', 'Arial Black', Arial, sans-serif", fontSize: "2rem", color: "#000", textTransform: "uppercase", margin: 0 }}>
          {title}
        </h3>
        <span style={{ fontFamily: "monospace", fontSize: "1.5rem", color: "#000" }}>{num}</span>
      </div>
      <p style={{ fontFamily: "monospace", fontSize: "10px", color: "#000", textTransform: "uppercase", lineHeight: 1.8, letterSpacing: "0.1em", opacity: 0.9, margin: 0 }}>
        {text}
      </p>
    </motion.div>
  );
};

// --- Mobile version ---
const MobileSteps: React.FC = () => {
  return (
    <section
      style={{
        ...gridBackgroundStyle,
        position: "relative",
        width: "100%",
        padding: "5rem 1.5rem 4rem",
        display: "flex",
        flexDirection: "column",
        gap: "2.5rem",
        overflow: "hidden",
      }}
    >
      <div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          style={{
            fontFamily: "'Bebas Neue', 'Arial Black', Arial, sans-serif",
            fontSize: "18vw",
            lineHeight: 0.8,
            color: "#000000",
            textTransform: "uppercase",
            letterSpacing: "-0.03em",
            margin: 0,
            padding: 0,
          }}
        >
          Here <br /> at every <br /> step
        </motion.h2>
        <p style={{ fontFamily: "monospace", fontSize: "10px", color: "#000", textTransform: "uppercase", lineHeight: 1.8, letterSpacing: "0.1em", opacity: 0.8, marginTop: "1.5rem", maxWidth: "24rem" }}>
          Navigating regulatory agencies can seem like an insurmountable task for architects, engineers, owners and contractors.
        </p>
      </div>

      <MobileCard index={0} num="01" title="Strategy" text="Experts in building and zoning code, guiding your project with confidence." />
      <MobileCard index={1} num="02" title="Communication" text="Trustworthy, quick, accountable, and fluent in all things related to the department of buildings." />
      <MobileCard index={2} num="03" title="Execution" text="Streamlining the approval process to keep your project on schedule and within compliance." />

      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "8.33%", top: 0, width: "1px", height: "100%", backgroundColor: "rgba(0,0,0,0.05)" }} />
        <div style={{ position: "absolute", left: "75%", top: 0, width: "1px", height: "100%", backgroundColor: "rgba(0,0,0,0.05)" }} />
      </div>
    </section>
  );
};

// --- Desktop version ---
const DesktopSteps: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Smooth progress for the "reveal" effects
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // 1. Reveal Masks (Clip Paths) - Content wipes in as you scroll
  const revealMask = useTransform(smoothProgress, [0.1, 0.4], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  const revealOpacity = useTransform(smoothProgress, [0.1, 0.3], [0, 1]);

  // Dramatic parallax movements
  const y1 = useTransform(scrollYProgress, [0, 1], [200, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [400, -400]);
  const y3 = useTransform(scrollYProgress, [0, 1], [600, -600]);
  
  // Subtle rotation as they move
  const r1 = useTransform(scrollYProgress, [0, 1], [-2, 2]);
  const r2 = useTransform(scrollYProgress, [0, 1], [1, -3]);
  const r3 = useTransform(scrollYProgress, [0, 1], [-1, 4]);

  return (
    <section 
      ref={containerRef} 
      className="relative w-full min-h-[160vh] py-24 overflow-hidden"
      style={gridBackgroundStyle}
    >
      {/* 1. Large Background Heading */}
      <div className="sticky top-24 px-10 lg:px-12 z-0">
        <motion.h2 
          style={{ opacity: revealOpacity }}
          className="font-bebas text-[15vw] lg:text-[14vw] leading-[0.8] text-black uppercase tracking-tighter"
        >
          Here <br /> at every <br /> step
        </motion.h2>
        <motion.div style={{ opacity: revealOpacity }} className="mt-8 max-w-sm bg-white/80 p-4 backdrop-blur-sm border border-black/10">
          <p className="font-mono text-xs text-black uppercase leading-relaxed tracking-wider opacity-80">
            Navigating complex digital landscapes can be challenging—this framework provides the structure, clarity, and precision required to turn ambitious ideas into high-performance assets.
          </p>
        </motion.div>
      </div>

      {/* 2. Floating Cards Container */}
      <div className="absolute top-0 right-0 w-full h-full pointer-events-none flex flex-col items-end px-24 pt-[30vh] gap-[5vh]">
        
        {/* Strategy Card */}
        <motion.div
          style={{ y: y1, rotate: r1, clipPath: revealMask, opacity: revealOpacity }}
          className="relative bg-white p-12 w-full max-w-md shadow-[0_30px_60px_rgba(0,0,0,0.05)] border-b-4 border-black pointer-events-auto z-10"
        >
          <div className="flex justify-between items-start mb-6 border-b border-black/10 pb-4">
            <h3 className="font-bebas text-4xl text-black uppercase">Strategy</h3>
            <span className="font-mono text-2xl text-black">01</span>
          </div>
          <p className="font-mono text-xs text-black uppercase leading-loose tracking-widest opacity-90">
            Experts in brand management and operations, guiding each venture with clarity and vision.
          </p>
        </motion.div>

        {/* Communication Card */}
        <motion.div
          style={{ y: y2, rotate: r2, clipPath: revealMask, opacity: revealOpacity }}
          className="relative bg-white p-12 w-full max-w-md shadow-[0_30px_60px_rgba(0,0,0,0.08)] border-b-4 border-black pointer-events-auto self-center lg:translate-x-20 z-20"
        >
          <div className="flex justify-between items-start mb-6 border-b border-black/10 pb-4">
            <h3 className="font-bebas text-4xl text-black uppercase">Communication</h3>
            <span className="font-mono text-2xl text-black">02</span>
          </div>
          <p className="font-mono text-xs text-black uppercase leading-loose tracking-widest opacity-90">
            Transparent, responsive, and consistent across all brands, ensuring every audience and partner stays informed
          </p>
        </motion.div>

        {/* Execution Card */}
        <motion.div
          style={{ y: y3, rotate: r3, clipPath: revealMask, opacity: revealOpacity }}
          className="relative bg-white p-12 w-full max-w-md shadow-[0_40px_80px_rgba(0,0,0,0.1)] border-b-4 border-black pointer-events-auto lg:-translate-x-12 z-30"
        >
          <div className="flex justify-between items-start mb-6 border-b border-black/10 pb-4">
            <h3 className="font-bebas text-4xl text-black uppercase">Execution</h3>
            <span className="font-mono text-2xl text-black">03</span>
          </div>
          <p className="font-mono text-xs text-black uppercase leading-loose tracking-widest opacity-90">
            Scaling and managing multiple platforms efficiently, keeping projects aligned, on brand, and high-performing.
          </p>
        </motion.div>
      </div>

      {/* 3. Layout Lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden mix-blend-difference">
        <div className="absolute left-[8.33%] top-0 w-px h-full bg-black/10" />
        <div className="absolute left-[50%] top-0 w-px h-full bg-black/10" />
        <div className="absolute left-[75%] top-0 w-px h-full bg-black/10" />
      </div>
    </section>
  );
};

const Steps: React.FC = () => {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isMobile ? <MobileSteps /> : <DesktopSteps />;
};

export default Steps;