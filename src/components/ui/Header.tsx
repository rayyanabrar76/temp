"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import Link from "next/link";

// Replace these with your own navigation links
const menuLinks = [
  { title: "Expertise",    href: "#" },
  { title: "Our Process",  href: "#" },
  { title: "Case Studies", href: "#" },
  { title: "Contact",      href: "#" },
];

const EASE:     [number, number, number, number] = [0.76, 0, 0.24, 1];
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3,  1];

type Phase = "expand" | "contract" | "assemble" | "fly" | "done";

const menuVariants: Variants = {
  initial: { clipPath: "inset(0 0 100% 0)" },
  animate: { clipPath: "inset(0 0 0% 0)",   transition: { duration: 0.8, ease: EASE } },
  exit:      { clipPath: "inset(100% 0 0 0)",   transition: { duration: 0.6, ease: EASE } },
};

const linkVariants: Variants = {
  initial: { opacity: 0, y: 40 },
  animate: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay:     0.4 + i * 0.1,
      duration: 0.6,
      ease: [0.215, 0.61, 0.355, 1] as [number, number, number, number],
    },
  }),
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const GPU_LAYER: React.CSSProperties = {
  transform:           "translateZ(0)",
  willChange:          "transform",
  backfaceVisibility: "hidden",
};

const getViewport = () => {
  const vv     = window.visualViewport;
  const w      = vv ? vv.width  : window.innerWidth;
  const h      = vv ? vv.height : window.innerHeight;
  const offsetTop = vv ? vv.offsetTop : 0;
  return { w, h, cx: w / 2, cy: offsetTop + h / 2 };
};

const SSR_WIN = { w: 1440, h: 900, cx: 720, cy: 450 };

const Header = () => {
  const [isOpen,       setIsOpen]       = useState(false);
  const [phase,         setPhase]        = useState<Phase>("expand");
  const [logoVisible,  setLogoVisible]  = useState(false);
  const [navVisible,   setNavVisible]   = useState(false);

  const brandRef = useRef<HTMLAnchorElement>(null);

  const [win,   setWin]   = useState(SSR_WIN);
  const [brand, setBrand] = useState({ cx: 100, cy: 45, w: 140, h: 44 });

  useEffect(() => {
    let lockedCy: number | null = null;

    const measure = () => {
      const vp = getViewport();
      if (lockedCy === null) lockedCy = vp.cy;
      setWin({ ...vp, cy: lockedCy });

      if (brandRef.current) {
        const r = brandRef.current.getBoundingClientRect();
        setBrand({
          cx: r.left + r.width  / 2,
          cy: r.top  + r.height / 2,
          w:  r.width,
          h:  r.height,
        });
      }
    };

    measure();
    window.addEventListener("resize", measure);
    window.visualViewport?.addEventListener("resize", measure);

    const timers: ReturnType<typeof setTimeout>[] = [];
    const after = (ms: number, fn: () => void) => {
      const id = setTimeout(fn, ms);
      timers.push(id);
    };

    after(300,  () => setPhase("contract")); 
    after(900,  () => setPhase("assemble")); 
    after(1500, () => { measure(); setPhase("fly"); }); 
    after(2050, () => {
      setLogoVisible(true);
      window.dispatchEvent(new CustomEvent("splashLanded"));
    });
    after(2200, () => setNavVisible(true));
    after(2450, () => setPhase("done"));

    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("resize", measure);
      window.visualViewport?.removeEventListener("resize", measure);
    };
  }, []);

  const isExpand   = phase === "expand";
  const isContract = phase === "contract";
  const isAssemble = phase === "assemble";
  const isFly      = phase === "fly";
  const isDone     = phase === "done";

  const hScaleX = isExpand ? 1 : isContract ? 220 / win.w : 80 / win.w;
  const vScaleY = isExpand ? 1 : isContract ? 220 / win.h : 80 / win.h;
  const circleD = isExpand ? 16 : isContract ? 56 : 84;
  const crossRot = isExpand ? 0 : 45;

  const flyDx = brand.cx - win.cx;
  const flyDy = brand.cy - win.cy;

  const lt = { duration: 0.65, ease: EASE };
  const ct = { duration: 0.55, ease: EASE };

  return (
    <>
      <AnimatePresence>
        {!isDone && (
          <motion.div
            key="splash-root"
            className="fixed inset-0 z-100 pointer-events-none"
            style={GPU_LAYER}
          >
            <motion.div
              className="absolute inset-0 bg-[#CC0000]"
              animate={{ opacity: isFly ? 0 : 1 }}
              transition={{ duration: 0.72, ease: EASE, delay: isFly ? 0.1 : 0 }}
            />

            <motion.div
              className="absolute"
              style={{ left: win.cx, top: win.cy, ...GPU_LAYER }}
              animate={{
                x:       isFly ? flyDx : 0,
                y:       isFly ? flyDy : 0,
                scale:   isFly ? 0.3   : 1,
                opacity: isFly ? 0     : 1,
              }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <motion.div
                className="absolute"
                style={{ left: 0, top: 0, ...GPU_LAYER }}
                animate={{ rotate: crossRot }}
                transition={lt}
              >
                <motion.div
                  className="absolute bg-white origin-center"
                  style={{ width: win.w, height: 2, x: -(win.w / 2), marginTop: -1, ...GPU_LAYER }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: hScaleX }}
                  transition={lt}
                />
                <motion.div
                  className="absolute bg-white origin-center"
                  style={{ width: 2, height: win.h, y: -(win.h / 2), marginLeft: -1, ...GPU_LAYER }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: vScaleY }}
                  transition={lt}
                />
              </motion.div>

              <motion.div
                className="absolute rounded-full border-2 border-white"
                style={GPU_LAYER}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{
                  width:   circleD,
                  height:   circleD,
                  x: -(circleD / 2),
                  y: -(circleD / 2),
                  opacity: isExpand ? 0.45 : 1,
                  scale: 1,
                }}
                transition={ct}
              />

              <motion.div
                className="absolute bg-white rounded-full"
                style={{ width: 6, height: 6, x: -3, y: -3, ...GPU_LAYER }}
                animate={{
                  scale:   isExpand ? 0 : 1,
                  opacity: isExpand ? 0 : 1,
                }}
                transition={{ duration: 0.35, ease: EASE_OUT, delay: isExpand ? 0 : 0.1 }}
              />

              <motion.div
                className="absolute"
                style={{ x: -20, y: -20, ...GPU_LAYER }}
                animate={{
                  opacity: isAssemble ? 1 : 0,
                  scale:   isAssemble ? 1 : 0.4,
                }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
              >
                {/* Replace with your logo */}
                <img
                  src="/logo/placeholder-logo.png"
                  alt=""
                  className="w-10 h-10 rounded-full object-contain bg-white p-1"
                />
              </motion.div>

              <motion.div
                className="absolute whitespace-nowrap text-center"
                style={{ left: "50%", x: "-50%", top: 50 }}
                animate={{
                  opacity: isAssemble ? 1 : 0,
                  y:       isAssemble ? 0 : 10,
                }}
                transition={{ duration: 0.45, ease: EASE_OUT, delay: isAssemble ? 0.18 : 0 }}
              >
                {/* Replace with your brand name */}
                <span className="text-white font-mono text-[9px] tracking-[0.28em] uppercase">
                  YOUR BRAND, LLC.
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="fixed top-0 left-0 w-full z-70 flex justify-between items-start p-4 md:p-8 lg:p-10 pointer-events-none">
        <motion.div
          style={{ originX: 0, originY: 0 }}
          animate={
            logoVisible
              ? { scale: 1,   opacity: 1, transition: { type: "spring", stiffness: 420, damping: 18, delay: 0.04 } }
              : { scale: 0.7, opacity: 0 }
          }
        >
          <Link
            href="/"
            ref={brandRef}
            className="flex items-center gap-2 pointer-events-auto px-2 py-1 bg-white border border-[#CC0000] shadow-sm"
          >
            {/* Replace with your logo */}
            <img
              src="/logo/placeholder-logo.png"
              alt="Brand Logo"
              className="object-contain rounded-full bg-white p-0.5 w-7 h-7 md:w-8 md:h-8"
            />
            {/* Replace with your brand name */}
            <span className="text-[#CC0000] tracking-[0.15em] text-[8px] md:text-[9px] uppercase leading-tight font-bold">
              Your <br /> Brand
            </span>
          </Link>
        </motion.div>

        <div className="flex items-stretch shadow-2xl pointer-events-auto overflow-hidden rounded-sm">
          <div className="overflow-hidden">
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="bg-white text-[#CC0000] px-6 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-gray-100 transition-all cursor-pointer min-w-24 block"
              initial={{ y: "100%", opacity: 0 }}
              animate={
                navVisible
                  ? { y: "0%", opacity: 1, transition: { type: "spring", stiffness: 380, damping: 22, delay: 0 } }
                  : { y: "100%", opacity: 0 }
              }
            >
              {isOpen ? "Close" : "Menu"}
            </motion.button>
          </div>
          <div className="overflow-hidden">
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="bg-[#1A1A1A] text-white px-3 flex items-center justify-center hover:bg-black transition-colors border-l border-white/10 cursor-pointer min-w-10 h-full"
              initial={{ y: "100%", opacity: 0 }}
              animate={
                navVisible
                  ? { y: "0%", opacity: 1, transition: { type: "spring", stiffness: 380, damping: 22, delay: 0.08 } }
                  : { y: "100%", opacity: 0 }
              }
            >
              <motion.div animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: 0.3 }}>
                {isOpen ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                  </svg>
                )}
              </motion.div>
            </motion.button>
          </div>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed inset-0 bg-[#CC0000] z-60 flex flex-col justify-end pb-12 lg:pb-24 px-6 md:px-20"
          >
            <div className="w-full max-w-screen-2xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-12">
              
              {/* LEFT SIDE: Navigation Links */}
              <nav className="flex flex-col">
                {menuLinks.map((link, i) => (
                  <div key={link.title} className="overflow-hidden py-1">
                    <motion.a
                      custom={i}
                      variants={linkVariants}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-white text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter hover:italic transition-all inline-block hover:translate-x-4 duration-300"
                    >
                      {link.title}
                    </motion.a>
                  </div>
                ))}
              </nav>

              {/* RIGHT SIDE: Inquiries & Copyright */}
              <div className="flex flex-col gap-6 text-white/70 font-mono text-[10px] uppercase tracking-widest text-left lg:text-right">
                <div>
                  <p className="text-white mb-2">Inquiries</p>
                  <p>hello@yourbrand.com</p>
                </div>
                <p>©2026 Your Brand, LLC.</p>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;