"use client";

/* Studio momentum scrolling: Lenis driven by gsap.ticker and kept in
 * lockstep with ScrollTrigger. Respects prefers-reduced-motion by
 * disabling smoothing entirely.
 */
import { createContext, useContext, useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/** Module-level handle for imperative callers (command shell nav). */
const lenisSingleton: { current: Lenis | null } = { current: null };

const LenisRefContext = createContext<{ current: Lenis | null }>(lenisSingleton);

export function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return; // native scrolling for reduced-motion users

    const instance = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisSingleton.current = instance;

    const onTicker = (time: number) => {
      instance.raf(time * 1000);
    };
    const onScroll = () => {
      ScrollTrigger.update();
    };

    gsap.ticker.add(onTicker);
    instance.on("scroll", onScroll);

    return () => {
      gsap.ticker.remove(onTicker);
      instance.off("scroll", onScroll);
      instance.destroy();
      lenisSingleton.current = null;
    };
  }, []);

  return <LenisRefContext.Provider value={lenisSingleton}>{children}</LenisRefContext.Provider>;
}

/** Access the live Lenis instance (null under reduced motion). */
export function useLenis(): Lenis | null {
  return useContext(LenisRefContext).current;
}

/** Smooth-scroll to an element id (falls back to native jump). */
export function scrollToId(id: string): void {
  const instance = lenisSingleton.current;
  const el = document.getElementById(id);
  if (!el) return;
  if (instance) {
    instance.scrollTo(el, { offset: -56, duration: 1.1 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
