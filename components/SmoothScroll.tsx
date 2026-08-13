"use client";

import { ReactLenis } from "@studio-freight/react-lenis";
import { ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    // Synchronize Lenis scrolling with GSAP ticker for flawless animations
    const update = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis 
      ref={lenisRef}
      root 
      options={{ 
        lerp: 0.07, // Adjust inertia weight (lower = smoother)
        duration: 1.5, 
        smoothWheel: true 
      }}
    >
      {children as any}
    </ReactLenis>
  );
}