'use client';

import { useEffect } from 'react';
import gsap from 'gsap';

export const useGSAPEntry = () => {
  useEffect(() => {
    const tl = gsap.timeline({
      defaults: { ease: 'power4.out', duration: 1.2 }
    });

    // 1. Reveal the lines of the headline (Masked Slide)
    tl.fromTo(
      '.hero-line',
      { y: 100, skewY: 7 },
      { y: 0, skewY: 0, stagger: 0.1, delay: 0.5 }
    )
    // 2. Fade in the eyebrow and sub-info
    .fromTo(
      '.hero-reveal',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, stagger: 0.1 },
      '-=0.8' // Overlap with headline animation
    );
  }, []);
};