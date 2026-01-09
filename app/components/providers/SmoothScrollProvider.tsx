// components/providers/SmoothScrollProvider.tsx
'use client';

import { ReactNode, useEffect } from 'react';
import Lenis from 'lenis';

export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Initialize Lenis with correct properties
    const lenis = new Lenis({
      duration: 1.2, // Controls the animation speed
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // A smooth easing curve
      // REMOVED: smooth: true, // This property doesn't exist in Lenis
    });

    // Connect Lenis to the browser's animation frame
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Clean up on component unmount
    return () => {
      lenis.destroy();
    };
  }, []);

  return <></>;
}