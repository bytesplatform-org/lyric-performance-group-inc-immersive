"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, MQ } from "./gsap";

/**
 * An endless row. It drifts on its own, speeds up with scroll velocity and
 * turns around when the page scrolls the other way.
 */
export function Marquee({
  children,
  speed = 40,
  reverse = false,
  className = "",
}: {
  children: ReactNode;
  /** seconds for one full loop */
  speed?: number;
  reverse?: boolean;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const track = root.current!.querySelector<HTMLElement>("[data-track]")!;
        gsap.set(track, { xPercent: reverse ? -50 : 0 });
        const loop = gsap.to(track, {
          xPercent: reverse ? 0 : -50,
          duration: speed,
          ease: "none",
          repeat: -1,
        });
        // start far into the loop so it can also run backwards
        loop.totalTime(speed * 500);
        let direction = 1;
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => (self.isActive ? loop.resume() : loop.pause()),
          onUpdate: (self) => {
            direction = self.direction;
            const boost = Math.min(Math.abs(self.getVelocity()) / 220, 6);
            gsap.to(loop, {
              timeScale: direction * (1 + boost),
              duration: 0.25,
              overwrite: true,
              onComplete: () => {
                gsap.to(loop, { timeScale: direction, duration: 1.2, ease: "power2.out" });
              },
            });
          },
        });
        return () => {
          st.kill();
          loop.kill();
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`overflow-hidden ${className}`}>
      <div data-track className="marquee-track">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
