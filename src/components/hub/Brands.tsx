"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// --- Glitch Reveal Animation ---
const HecticReveal = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  return (
    <div className="overflow-visible flex flex-wrap leading-[0.8] whitespace-normal">
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: "110%", skewX: 20 }}
          whileInView={{ y: 0, skewX: 0 }}
          transition={{
            duration: 0.2,
            delay: delay + i * 0.01,
            ease: [0.33, 1, 0.68, 1],
          }}
          className="inline-block"
          viewport={{ once: true }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
};

// --- Hectic 3D: High Speed Wireframes ---
const HecticBackground = ({ index }: { index: number }) => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const { viewport } = useThree();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 2.5;
      meshRef.current.rotation.x = t * 1.5;
      meshRef.current.position.z = Math.sin(t * 5) * 2;
      meshRef.current.position.x = THREE.MathUtils.lerp(
        meshRef.current.position.x,
        (state.mouse.x * viewport.width) / 2,
        0.1
      );
    }
  });

  return (
    <mesh ref={meshRef} scale={3}>
      {index % 2 === 0 ? (
        <torusGeometry args={[10, 0.1, 16, 100]} />
      ) : (
        <octahedronGeometry args={[6, 0]} />
      )}
      <meshBasicMaterial color="#000" wireframe transparent opacity={0.1} />
    </mesh>
  );
};

// --- Responsive Hectic Section ---
const HecticSection = ({ logoPath, index, details, url, description }: any) => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const xLeft = useTransform(scrollYProgress, [0, 0.5], [-100, 0]);
  const xRight = useTransform(scrollYProgress, [0, 0.5], [100, 0]);
  const rotateImage = useTransform(scrollYProgress, [0, 1], [-5, 5]);

  return (
    <section
      ref={targetRef}
      className="relative min-h-screen bg-white overflow-hidden border-b-2 border-black flex items-center py-20 lg:py-0"
    >
      {/* 3D Chaos Layer */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 15] }} dpr={[1, 2]}>
          <HecticBackground index={index} />
        </Canvas>
      </div>

      <div className="container mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 relative z-10 items-center">
        {/* Left/Top: Image Container */}
        <motion.div
          style={{ x: xLeft, rotate: rotateImage }}
          className="col-span-1 lg:col-span-6 relative aspect-square group"
        >
          <Image
            src={logoPath}
            alt={`${details.sector} brand logo`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 800px"
            priority={index === 0}
            className="object-contain grayscale contrast-[2] transition-all duration-75 group-hover:skew-x-12 group-hover:scale-105"
          />
        </motion.div>

        {/* Right/Bottom: White Card */}
        <motion.div
          style={{ x: xRight }}
          className="col-span-1 lg:col-span-6 relative bg-white p-8 lg:p-12 w-full shadow-[0_40px_80px_rgba(0,0,0,0.1)] border-b-4 border-black pointer-events-auto lg:-translate-x-12 z-30"
        >
          <div className="space-y-6">
            <div className="flex justify-between items-start mb-6 border-b border-black/10 pb-4">
              <div className="flex flex-col">
                <span className="font-mono text-[8px] uppercase tracking-widest text-black/40">
                  Ref_ID // 00{index + 1}
                </span>
                <h3 className="font-black text-2xl lg:text-3xl text-black uppercase italic">
                  Execution
                </h3>
              </div>
              <span className="font-mono text-2xl text-black">0{index + 1}</span>
            </div>

            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase italic tracking-tighter leading-[0.8] overflow-wrap-anywhere text-black">
              <HecticReveal text={details.sector} delay={0.2} />
            </h2>

            <p className="font-mono text-[10px] lg:text-xs text-black uppercase leading-loose tracking-widest opacity-90 border-l border-black/20 pl-4 py-2">
              {description}
            </p>

            <div className="grid grid-cols-2 gap-y-6 lg:gap-y-4 pt-8 border-t border-black/10">
              {Object.entries(details).map(([key, value]) => (
                <div key={key} className="group cursor-crosshair">
                  <div className="font-mono text-[7px] lg:text-[8px] uppercase tracking-widest text-black/30 group-hover:text-red-500 transition-colors">
                    {key}
                  </div>
                  <div className="font-mono text-xs lg:text-sm font-bold uppercase italic text-black group-hover:translate-x-2 transition-transform">
                    {String(value)}
                  </div>
                </div>
              ))}
            </div>

            <motion.a
              href={url}
              whileHover={{ scale: 1.02, backgroundColor: "#000", color: "#fff" }}
              whileTap={{ scale: 0.98 }}
              className="mt-8 lg:mt-12 block border-2 border-black p-4 text-center font-black uppercase italic tracking-widest transition-colors text-sm lg:text-base text-black"
            >
              Access Protocol →
            </motion.a>
          </div>
        </motion.div>
      </div>

      <div className="hidden lg:flex absolute right-4 top-0 bottom-0 w-px bg-black/10 flex-col justify-around text-[8px] font-mono uppercase tracking-[1em] [writing-mode:vertical-rl] opacity-20">
        <span>Transmission_Incoming</span>
        <span>Transmission_Incoming</span>
        <span>Transmission_Incoming</span>
      </div>
    </section>
  );
};

export default function Brands() {
  const ventures = [
    {
      logoPath: "/logo/placeholder-logo.webp", // Replace with your brand logo
      url: "#",
      description:
        "Your brand one description goes here. Describe the mission, aesthetic, and value proposition of this venture.",
      details: {
        sector: "YOUR SECTOR",
        origin: "CITY",
        year: "2024",
        engine: "ENGINE_TAG",
      },
    },
    {
      logoPath: "/logo/placeholder-logo.webp", // Replace with your brand logo
      url: "#",
      description:
        "Your brand two description goes here. Describe the mission, aesthetic, and value proposition of this venture.",
      details: {
        sector: "YOUR SECTOR",
        origin: "CITY",
        year: "2023",
        engine: "ENGINE_TAG",
      },
    },
  ];

  return (
    <main className="bg-white selection:bg-red-500 selection:text-white">
      {ventures.map((brand, i) => (
        <HecticSection key={i} {...brand} index={i} />
      ))}
    </main>
  );
}