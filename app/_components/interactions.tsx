"use client";

import { useEffect, useRef } from "react";
import { gsap, MQ } from "./gsap";

/**
 * Pointer interactions for the whole page, set up once with delegated
 * listeners so sections only need data attributes:
 *
 * - a follower that grows into a labelled ember ball over [data-cursor="Label"]
 * - [data-magnetic] elements lean toward the pointer and spring back
 * - .spot cards get --mx / --my for their light
 * - [data-tilt] cards tip in 3D toward the pointer
 *
 * Only for a mouse or trackpad, and not under reduced motion.
 */
export function Interactions() {
  const cursor = useRef<HTMLDivElement>(null);
  const ball = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ok = window.matchMedia(`${MQ.finePointer} and ${MQ.motion}`);
    if (!ok.matches || !cursor.current || !ball.current || !label.current) return;

    const el = cursor.current;
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
    let shown = false;
    let labelled: Element | null = null;
    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;

    const release = (target: HTMLElement | null, props: gsap.TweenVars) => {
      if (target) gsap.to(target, { ...props, duration: 0.9, ease: "elastic.out(1, 0.45)" });
    };

    const move = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { opacity: 1, duration: 0.3 });
      }
      xTo(e.clientX);
      yTo(e.clientY);
      const target = e.target as Element | null;

      // labelled ball
      const over = target?.closest("[data-cursor]") ?? null;
      if (over !== labelled) {
        labelled = over;
        if (over) label.current!.textContent = over.getAttribute("data-cursor");
        gsap.to(ball.current, { scale: over ? 1 : 0, duration: 0.5, ease: over ? "back.out(1.7)" : "power3.out" });
      }

      // spotlight
      const spot = target?.closest<HTMLElement>(".spot");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--my", `${e.clientY - r.top}px`);
      }

      // magnetic
      const m = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (m !== magnet) {
        release(magnet, { x: 0, y: 0 });
        magnet = m;
      }
      if (m) {
        const r = m.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        gsap.to(m, { x: dx * 0.28, y: dy * 0.38, duration: 0.5, ease: "power3.out" });
      }

      // tilt
      const t = target?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (t !== tilt) {
        release(tilt, { rotateX: 0, rotateY: 0 });
        tilt = t;
      }
      if (t) {
        const r = t.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(t, {
          rotateY: px * 10,
          rotateX: -py * 10,
          transformPerspective: 900,
          duration: 0.6,
          ease: "power3.out",
        });
      }
    };

    const leave = () => {
      shown = false;
      gsap.to(el, { opacity: 0, duration: 0.3 });
    };

    const down = () => gsap.to(ball.current, { scale: labelled ? 0.85 : 0, duration: 0.2 });
    const up = () => gsap.to(ball.current, { scale: labelled ? 1 : 0, duration: 0.4, ease: "back.out(2)" });

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={cursor} className="cursor" aria-hidden>
      <div ref={ball} className="cursor-ball">
        <span ref={label} />
      </div>
    </div>
  );
}
