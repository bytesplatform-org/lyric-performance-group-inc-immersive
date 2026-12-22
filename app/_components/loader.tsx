"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ } from "./gsap";
import { playIntro, resetIntro } from "./intro";
import { hasNavigated } from "./page-transition";
import { setScrollLocked } from "./smooth-scroll";
import { Spark } from "./ui";

const words = ["Lead yourself", "Lead people", "Lead the mission"];

/**
 * Opening curtain: a counter runs to 100 while the three Deckplate Leader
 * pillars flick past, then the ink panel and an gold panel behind it lift
 * away on a curve and hand the clock to the hero.
 */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // a fresh intro for this visit to the page
      resetIntro();
      const mm = gsap.matchMedia();

      mm.add(MQ.reduce, () => {
        const tl = gsap.timeline();
        tl.to(root.current, { autoAlpha: 0, duration: 0.4 }).addLabel("reveal", 0);
        playIntro(tl);
      });

      mm.add(MQ.motion, () => {
        // Arriving from another page: the page curtain has already played, so
        // skip the counter and let the hero's entrance run as the curtain lifts.
        if (hasNavigated()) {
          gsap.set(root.current, { display: "none" });
          const tl = gsap.timeline();
          tl.addLabel("reveal", 0.35).to({}, { duration: 2.5 }, 0);
          playIntro(tl);
          return;
        }
        setScrollLocked(true);
        // read by the pointer trail, which stays off until the curtain lifts
        document.documentElement.setAttribute("data-loading", "");
        const count = root.current!.querySelector("[data-count-out]")!;
        const counter = { v: 0 };
        const tl = gsap.timeline({
          defaults: { ease: "expo.inOut" },
          onComplete: () => {
            gsap.set(root.current, { display: "none" });
          },
        });

        tl.from("[data-loader-logo]", { yPercent: 120, duration: 0.9, ease: "expo.out" }, 0)
          .to(
            counter,
            {
              v: 100,
              duration: 1.9,
              ease: "power2.inOut",
              onUpdate: () => {
                count.textContent = String(Math.round(counter.v)).padStart(3, "0");
              },
            },
            0.1,
          )
          .to("[data-loader-bar]", { scaleX: 1, duration: 1.9, ease: "power2.inOut" }, 0.1);

        // pillars flick through strictly one after another: each leaves before the next arrives
        const pillars = gsap.utils.toArray<HTMLElement>("[data-loader-word]");
        gsap.set(pillars, { yPercent: 110, autoAlpha: 1 });
        const flick = gsap.timeline();
        pillars.forEach((word, i) => {
          flick.to(word, { yPercent: 0, duration: 0.42, ease: "expo.out" });
          if (i < pillars.length - 1) {
            flick.to(word, { yPercent: -110, duration: 0.3, ease: "expo.in" }, "+=0.12");
          }
        });
        tl.add(flick, 0.15);

        tl.addLabel("out", ">-0.05")
          .to("[data-loader-inner]", { yPercent: -30, opacity: 0, duration: 0.7, ease: "expo.in" }, "out")
          .to(
            "[data-loader-panel]",
            {
              yPercent: -100,
              borderBottomLeftRadius: "50% 18vh",
              borderBottomRightRadius: "50% 18vh",
              duration: 1.1,
              stagger: { each: 0.12, from: "end" },
            },
            "out+=0.35",
          )
          .addLabel("reveal", "out+=0.75")
          .add(() => {
            setScrollLocked(false);
            document.documentElement.removeAttribute("data-loading");
          }, "reveal+=0.4");

        playIntro(tl);
        return () => {
          setScrollLocked(false);
          document.documentElement.removeAttribute("data-loading");
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="loader fixed inset-0 z-[100]" aria-hidden>
      {/* gold panel sits behind and leaves second */}
      <div data-loader-panel className="absolute inset-0 bg-gold" />
      <div data-loader-panel className="absolute inset-0 bg-ink" />
      <div data-loader-inner className="absolute inset-0 flex flex-col justify-between p-6 text-white sm:p-10">
        <div className="overflow-hidden">
          <div data-loader-logo className="flex items-center gap-3 text-sm font-semibold">
            <Spark className="size-4 text-gold twinkle" />
            Lyric Performance Group
          </div>
        </div>

        <div className="relative h-[1.1em] overflow-hidden text-[clamp(2.6rem,8vw,7.5rem)] leading-none font-semibold tracking-[-0.04em]">
          {words.map((w) => (
            <span key={w} data-loader-word className="invisible absolute inset-0">
              {w}
            </span>
          ))}
        </div>

        <div>
          <div className="mb-4 flex items-end justify-between">
            <span className="text-sm text-ash">The Deckplate System</span>
            <span data-count-out className="wide text-[clamp(3rem,9vw,8rem)] leading-[0.8] font-extrabold text-gold tabular-nums">
              000
            </span>
          </div>
          <div className="h-px w-full bg-white/15">
            <div data-loader-bar className="h-full origin-left scale-x-0 bg-gold" />
          </div>
        </div>
      </div>
    </div>
  );
}
