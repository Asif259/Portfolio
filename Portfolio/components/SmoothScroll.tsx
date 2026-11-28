"use client";

import { useEffect } from "react";
import { setLenis } from "@/lib/scroll";

/**
 * Lenis smooth scroll, driven by the GSAP ticker so ScrollTrigger stays in sync.
 * Both libraries load after the page is interactive (idle), keeping them off the critical path.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lenis: import("lenis").default | null = null;
    let tick: ((time: number) => void) | null = null;
    let cancelled = false;

    const start = async () => {
      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        touchMultiplier: 1.2,
        anchors: { offset: -80 },
      });
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);

      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    };

    const idle = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 200));
    idle(() => void start());

    return () => {
      cancelled = true;
      if (tick) {
        import("gsap").then(({ default: gsap }) => gsap.ticker.remove(tick!));
      }
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
