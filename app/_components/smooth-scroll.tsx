"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, MQ } from "./gsap";
import { hasNavigated } from "./page-transition";

let lenisInstance: Lenis | null = null;
let scrollLocked = false;

/**
 * Freeze or release page scroll (the loader holds it until it lifts). The lock
 * is remembered, so a Lenis instance created after it starts out stopped.
 */
export function setScrollLocked(locked: boolean) {
  scrollLocked = locked;
  if (lenisInstance) {
    if (locked) lenisInstance.stop();
    else lenisInstance.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

/**
 * Lenis smooth scrolling on gsap's ticker, kept in step with ScrollTrigger.
 * Renders nothing and stays off under prefers-reduced-motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    // Arriving from another page at a #section (the nav's Programs link):
    // go there once the layout has settled, instead of starting at the top.
    const target = hasNavigated() && window.location.hash ? window.location.hash : "";
    let jumped = false;
    const refresh = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      const el = target && !jumped ? document.querySelector<HTMLElement>(target) : null;
      if (el) {
        jumped = true;
        if (lenis) lenis.scrollTo(el, { immediate: true, force: true });
        else el.scrollIntoView();
      }
    };

    // A reload always starts at the top: no restored position, no leftover
    // #section in the address, and nothing remembered by ScrollTrigger.
    history.scrollRestoration = "manual";
    ScrollTrigger.clearScrollMemory("manual");
    if (window.location.hash && !target) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    if (window.matchMedia(MQ.motion).matches) {
      lenis = new Lenis({ lerp: 0.1, anchors: true, autoRaf: false });
      lenisInstance = lenis;
      if (scrollLocked) lenis.stop();
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Line breaks and heights move once fonts and images land.
    let cancelled = false;
    document.fonts?.ready.then(() => !cancelled && refresh());
    if (document.readyState === "complete") requestAnimationFrame(refresh);
    else window.addEventListener("load", refresh, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", refresh);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      if (lenisInstance === lenis) lenisInstance = null;
    };
  }, []);

  return null;
}
