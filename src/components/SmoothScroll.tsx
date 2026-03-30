"use client";

import { ReactLenis } from "@studio-freight/react-lenis";
import { ReactNode, useEffect, useState } from "react";

interface SmoothScrollProps {
  children: ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const [mounted, setMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Simple check to see if we are on a desktop device
    setIsDesktop(!/Mobi|Android/i.test(navigator.userAgent));
  }, []);

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        /* - Duration: 1.8s on Desktop (Faster than 3.0s, but still smooth)
           - Lerp: 0.07 on Desktop (More responsive than 0.04)
        */
        duration: isDesktop ? 1.8 : 3.0, 
        lerp: isDesktop ? 0.07 : 0.04, 
        
        smoothWheel: true,
        wheelMultiplier: isDesktop ? 0.9 : 0.6, 
        
        /* MOBILE SPECIFIC (STRICTLY PRESERVED) */
        touchMultiplier: 0.7, 
        infinite: false,
        gestureOrientation: "vertical",
        smoothTouch: true, 
        syncTouch: true,
      } as any}
    >
      {children as any}
    </ReactLenis>
  );
}