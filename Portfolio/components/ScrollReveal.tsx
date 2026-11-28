"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
}

/**
 * Reveals children once on scroll (GSAP ScrollTrigger.batch, staggered).
 * Targets [data-reveal] descendants when present, otherwise direct children.
 * Only items below the fold are hidden, so GSAP loading late causes no visible flash.
 * Wrapper is display:contents, so layout is unchanged.
 */
export default function ScrollReveal({ children, className = "" }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revert: (() => void) | null = null;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const marked = root.querySelectorAll<HTMLElement>("[data-reveal]");
        const all = marked.length ? Array.from(marked) : (Array.from(root.children) as HTMLElement[]);
        const below = all.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.88);
        if (below.length) gsap.set(below, { autoAlpha: 0, y: 36 });

        ScrollTrigger.batch(below, {
          start: "top 88%",
          once: true,
          interval: 0.08,
          batchMax: 4,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 1,
              ease: "expo.out",
              stagger: 0.09,
              overwrite: true,
            }),
        });
      });
      revert = () => mm.revert();
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  return (
    <div ref={ref} className={`contents ${className}`}>
      {children}
    </div>
  );
}
