"use client";

import { useEffect, useRef } from "react";
import { startGlow, type palettes } from "../_gl/glow";
import { MQ } from "./gsap";

/** The satin shader as a background layer. Under reduced motion it stays a flat colour. */
export function GlowCanvas({ palette, className = "" }: { palette: keyof typeof palettes; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    if (!el || window.matchMedia(MQ.reduce).matches) return;
    return startGlow(el, palette, {
      onReady: () => {
        el.style.opacity = "1";
      },
    });
  }, [palette]);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className={`pointer-events-none absolute inset-0 size-full opacity-0 transition-opacity duration-1000 ${className}`}
    />
  );
}
