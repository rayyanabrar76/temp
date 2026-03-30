"use client";

import React, { useRef, useMemo, useEffect, useState, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

let heroSplashDone = false;

// --- Static Video Render Component ---
const HoverVideoPop = ({ index, x, y, isMobile }: { index: number | null, x: number, y: number, isMobile: boolean }) => {
  const videos = ["/videos/your-video.mp4"]; // Replace with your video file
  const [pagePos, setPagePos] = useState({ x: 0, y: 0 });
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (index !== null) {
      setPagePos({ 
        x: x, 
        y: y + window.scrollY 
      });
    }
  }, [index, x, y]);

  useEffect(() => {
    if (index !== null && videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          if (error.name !== "AbortError") {
            console.warn("Playback error:", error);
          }
        });
      }
    }
  }, [index]);
  
  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: -2 }}
          exit={{ opacity: 0, scale: 1.05 }}
          style={{
            position: "absolute",
            left: pagePos.x,
            top: pagePos.y,
            translateX: "-50%",
            translateY: "-50%",
            pointerEvents: "none",
          }}
          className={`z-100verflow-hidden border border-white shadow-xl bg-black ${isMobile ? 'w-24' : 'w-40'} aspect-9/16`}
        >
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            className="w-full h-full object-cover grayscale contrast-125 brightness-90"
          >
            <source src={videos[index % videos.length]} type="video/mp4" />
          </video>
          <div className="absolute top-1 left-1 bg-white text-black text-[6px] md:text-[7px] font-mono px-1 uppercase">
            REC_0{ (index % 3) + 1 }
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const MovingGrid: React.FC<{ isMobile: boolean }> = ({ isMobile }) => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const shaderArgs = useMemo(() => ({
    uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color("#ffffff") } },
    vertexShader: `
      varying vec2 vUv; varying float vZ; uniform float uTime;
      void main() {
        vUv = uv; vec3 pos = position;
        float noise = sin(pos.x * 0.1 + uTime * 1.2) * cos(pos.y * 0.1 + uTime * 1.2);
        pos.z += noise * 4.0; vZ = pos.z;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv; varying float vZ; uniform float uTime; uniform vec3 uColor;
      void main() {
        vec2 gridUv = fract(vUv * 45.0 - vec2(0.0, uTime * 0.35));
        float strength = step(0.98, gridUv.x) + step(0.98, gridUv.y);
        float alpha = clamp(strength, 0.0, 1.0) * 0.25 + (vZ * 0.02);
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
  }), []);

  useFrame((state) => {
    if (meshRef.current) {
      (meshRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value = state.clock.getElapsedTime();
      if (!isMobile) {
        meshRef.current.rotation.x = -Math.PI / 2.2 + state.mouse.y * 0.08;
        meshRef.current.rotation.z = state.mouse.x * 0.04;
      }
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -12, -5]}>
      <planeGeometry args={[300, 300, 100, 100]} />
      <shaderMaterial args={[shaderArgs]} transparent side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  );
};

const Hero: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [heroReady, setHeroReady] = useState(() => heroSplashDone);
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);
  const [videoPos, setVideoPos] = useState({ x: 0, y: 0 });
  const [counter, setCounter] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (heroSplashDone) return;
    const onLanded = () => { heroSplashDone = true; setHeroReady(true); };
    window.addEventListener("splashLanded", onLanded);
    return () => window.removeEventListener("splashLanded", onLanded);
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isMobile) return;
    setActiveVideoIndex(null);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setVideoPos({ x: e.clientX, y: e.clientY });
      setActiveVideoIndex(counter);
      setCounter((prev) => prev + 1);
    }, 120);
  };

  const handleTouch = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isMobile) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;

    setActiveVideoIndex(null);
    setTimeout(() => {
        setVideoPos({ x: clientX, y: clientY });
        setActiveVideoIndex(counter);
        setCounter((prev) => prev + 1);
    }, 10);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onClick={handleTouch}
      className="relative w-full overflow-hidden bg-[#CC0000] selection:bg-white selection:text-[#CC0000] flex flex-col"
      style={{ height: "100dvh" }}
    >
      <HoverVideoPop index={activeVideoIndex} x={videoPos.x} y={videoPos.y} isMobile={isMobile} />

      <div className="absolute inset-0 opacity-15 z-20 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)", backgroundSize: "8px 8px" }} />
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute left-[8.33%] top-0 w-px h-full bg-white/10" />
        <div className="absolute left-[50%] top-0 w-px h-full bg-white/10" />
      </div>

      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 5, 35], fov: 45 }} gl={{ antialias: false }}>
          <fog attach="fog" args={["#CC0000", 25, 80]} />
          <Suspense fallback={null}><MovingGrid isMobile={isMobile} /></Suspense>
        </Canvas>
      </div>

      <nav className="relative z-40 w-full grid grid-cols-12 p-6 md:p-10 lg:p-12 font-mono text-[10px] uppercase tracking-[0.2em] text-white">
        <div className="col-span-6 lg:col-span-1 flex items-center gap-3">
          <div className="w-5 h-5 border border-white rounded-full flex items-center justify-center"><div className="w-1.5 h-1.5 bg-white rounded-full" /></div>
          {/* Replace with your brand unit label */}
          <span className="lg:hidden text-white/60">YOUR_BRAND // UNIT_01</span>
        </div>
      </nav>

      <div className="relative z-30 mt-auto w-full p-6 md:p-10 lg:p-12 pb-8 md:pb-12 pointer-events-none">
        <div className="grid grid-cols-12 items-end">
          <div className="col-span-12 lg:col-span-9 translate-y-4 md:translate-y-8">
            <motion.h1
              initial={{ y: 100, opacity: 0 }}
              animate={heroReady ? { y: 0, opacity: 1 } : { y: 100, opacity: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-bold text-white leading-[0.72] tracking-[-0.03em] uppercase"
              style={{ fontFamily: "'Bebas Neue', 'Arial Black', Arial, sans-serif", fontSize: isMobile ? "22vw" : "clamp(8rem, 16vw, 18rem)" }}
            >
              {/* Replace with your brand name */}
              Your <br /> Brand Name
            </motion.h1>
          </div>
          <div className="col-span-12 lg:col-start-10 lg:col-span-3 mt-10 lg:mt-0 lg:pb-6">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={heroReady ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }} className="relative pointer-events-auto border-l-2 border-white pl-6">
              {/* Replace with your tagline */}
              <p className="font-sans text-white leading-[1.1] font-medium tracking-tight" style={{ fontSize: isMobile ? "1rem" : "clamp(1rem, 1.4vw, 1.5rem)" }}>
                Your tagline <br /> goes right <br /> here.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;