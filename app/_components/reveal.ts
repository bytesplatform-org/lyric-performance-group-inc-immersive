"use client";

import type { RefObject } from "react";
import { gsap, ScrollTrigger, SplitText, useGSAP, MQ } from "./gsap";
import { entranceDelay } from "./page-transition";

/**
 * Entrances for a section, driven by data attributes inside it:
 *
 * - [data-split]  heading words rise out of a mask, one after another
 * - [data-mark]   pill backgrounds wipe in after their heading
 * - [data-fade]   blocks lift and fade in, staggered when they arrive together
 * - [data-pop]    cards scale and turn in from a slight angle
 * - [data-count]  numbers count up from zero (the attribute holds the target)
 *
 * Each plays once when it scrolls into view. Under reduced motion nothing moves.
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const q = gsap.utils.selector(scope);
        // While the page curtain is still up, hold whatever is already on screen until it lifts.
        const liftsAt = performance.now() + entranceDelay() * 1000;
        const wait = () => Math.max(0, (liftsAt - performance.now()) / 1000);

        q("[data-split]").forEach((el: HTMLElement) => {
          const marks = el.querySelectorAll("[data-mark]");
          if (marks.length) gsap.set(marks, { scaleX: 0 });
          SplitText.create(el, {
            type: "words",
            mask: "words",
            autoSplit: true,
            onSplit(self) {
              const tl = gsap.timeline({
                scrollTrigger: { trigger: el, start: "top 86%", once: true },
              });
              // a heading already on screen starts once the curtain has lifted
              const at = el.getBoundingClientRect().top < window.innerHeight ? wait() : 0;
              tl.from(self.words, { yPercent: 115, rotate: 4, duration: 1.05, stagger: 0.055, ease: "expo.out" }, at);
              if (marks.length) {
                tl.to(marks, { scaleX: 1, duration: 0.9, stagger: 0.12, ease: "expo.inOut" }, at + 0.25);
              }
              return tl;
            },
          });
        });

        // marks outside split headings
        q("[data-mark]").forEach((mark: HTMLElement) => {
          if (mark.closest("[data-split]")) return;
          gsap.fromTo(
            mark,
            { scaleX: 0 },
            { scaleX: 1, duration: 1, ease: "expo.inOut", scrollTrigger: { trigger: mark, start: "top 88%", once: true } },
          );
        });

        const fades = q("[data-fade]");
        if (fades.length) gsap.set(fades, { y: 48, opacity: 0 });
        if (fades.length) ScrollTrigger.batch(fades, {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { y: 0, opacity: 1, duration: 1.1, stagger: 0.09, ease: "expo.out", overwrite: true, delay: wait() }),
        });

        const pops = q("[data-pop]");
        if (pops.length) gsap.set(pops, { y: 80, scale: 0.9, rotate: (i: number) => (i % 2 ? 3 : -3), opacity: 0 });
        if (pops.length) ScrollTrigger.batch(pops, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              y: 0,
              scale: 1,
              rotate: 0,
              opacity: 1,
              duration: 1.2,
              stagger: 0.1,
              ease: "expo.out",
              overwrite: true,
              delay: wait(),
            }),
        });

        q("[data-count]").forEach((el: HTMLElement) => {
          const target = Number(el.dataset.count);
          const counter = { v: 0 };
          el.textContent = "0";
          gsap.to(counter, {
            v: target,
            duration: 2,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(counter.v));
            },
          });
        });
      });
    },
    { scope },
  );
}
