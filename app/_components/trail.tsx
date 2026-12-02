"use client";

import { useEffect, useRef } from "react";
import { startTrail } from "../_gl/trail";
import { MQ } from "./gsap";

/**
 * The liquid pointer trail, over the whole page. Mouse and trackpad only, and
 * off under reduced motion. The canvas never takes clicks.
 */
export function Trail() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    if (!window.matchMedia(`${MQ.finePointer} and ${MQ.motion}`).matches) return;
    return startTrail(el);
  }, []);

  return <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 z-[65] size-full" />;
}
