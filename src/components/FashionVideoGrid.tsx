"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

const FashionVideoGrid = () => {
  const [windowWidth, setWindowWidth] = useState(0);

  // Replace these with your own video titles and categories
  const videoData = [
    { title: "Your Video Title One", category: "Campaign_F/W" },
    { title: "Your Video Title Two", category: "Editorial" },
    { title: "Your Video Title Three", category: "Brand_Film" },
  ];

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = windowWidth > 0 && windowWidth < 768;

  return (
    <section className="bg-white py-12 px-4 lg:px-8">
      <div className="mb-8 border-b-2 border-black pb-4">
        {/* Replace with your section title */}
        <h2 className="text-4xl lg:text-6xl font-black uppercase italic tracking-tighter leading-none">
          Motion <br /> Archives
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        {videoData.map((item, i) => {
          if (isMobile && i !== 0) return null;

          return (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative aspect-9/16 overflow-hidden bg-black border-2 border-black group"
            >
              <video
                ref={(el) => { videoRefs.current[i] = el; }}
                autoPlay
                muted
                loop
                playsInline
                onLoadedMetadata={(e) => {
                  e.currentTarget.currentTime = i * 5; 
                }}
                className="w-full h-full object-cover grayscale contrast-[1.1] group-hover:grayscale-0 transition-all duration-700"
              >
                {/* Replace with your video file */}
                <source src="/videos/your-video.mp4" type="video/mp4" />
              </video>
              
              <div className="absolute bottom-0 left-0 p-6 w-full bg-linear-to-t from-black/90 via-black/40 to-transparent pointer-events-none">
                <span className="text-[10px] font-mono text-white/60 uppercase block mb-1">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-white uppercase italic leading-none">
                  {item.title}
                </h3>
              </div>
              
              {/* Scanline Detail */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-size-[100%_2px,3px_100%]" />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default FashionVideoGrid;