import type Lenis from "lenis";

let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

/** Smooth-scroll to an element with a fixed header offset; native fallback when Lenis is off (reduced motion). */
export function scrollToElement(el: Element, offset = -80) {
  if (instance) {
    instance.scrollTo(el as HTMLElement, { offset, duration: 1.2 });
    return;
  }
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: "smooth" });
}
