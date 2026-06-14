"use client";

import { ReactLenis } from "@lenis/react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Hook Lenis scrolling into GSAP ScrollTrigger updates
    const lenisInstance = lenisRef.current?.lenis;
    if (lenisInstance) {
      lenisInstance.on("scroll", () => {
        ScrollTrigger.update();
      });
      
      // Integrate GSAP ticker with Lenis scroll
      gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      
      gsap.ticker.lagSmoothing(0);
    }

    return () => {
      const lenisInstanceCleanup = lenisRef.current?.lenis;
      if (lenisInstanceCleanup) {
        lenisInstanceCleanup.off("scroll");
      }
      gsap.ticker.remove(() => {});
    };
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1.0,
      }}
    >
      {children}
    </ReactLenis>
  );
}
