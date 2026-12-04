"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ } from "./gsap";

/**
 * A background of soft royal-blue and gold light that drifts slowly. Plain
 * CSS gradients moved by GSAP, for the pages that carry no shaders.
 */
export function Sheen({ className = "" }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.utils.toArray<HTMLElement>("[data-blob]").forEach((blob, i) => {
          gsap.to(blob, {
            xPercent: gsap.utils.random(-18, 18),
            yPercent: gsap.utils.random(-14, 14),
            scale: gsap.utils.random(0.9, 1.15),
            duration: 9 + i * 3,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div
        data-blob
        className="absolute -top-[30%] -left-[15%] size-[75%] rounded-full bg-[radial-gradient(closest-side,rgb(39_96_190/0.75),transparent)]"
      />
      <div
        data-blob
        className="absolute top-[20%] -right-[20%] size-[70%] rounded-full bg-[radial-gradient(closest-side,rgb(239_184_63/0.28),transparent)]"
      />
      <div
        data-blob
        className="absolute -bottom-[35%] left-[25%] size-[70%] rounded-full bg-[radial-gradient(closest-side,rgb(29_79_155/0.8),transparent)]"
      />
      <div className="grain absolute inset-0" />
    </div>
  );
}
