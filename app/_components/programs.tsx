"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { leader, programs } from "../content";
import { GLPhoto } from "./gl-photo";
import { GlowCanvas } from "./glow-canvas";
import { gsap, ScrollTrigger, useGSAP, MQ } from "./gsap";
import { useReveal } from "./reveal";
import { ArrowSwap, Button, Mark, Spark } from "./ui";

const all = [leader, ...programs];

// Stock photos from Unsplash (free licence), standing in for client photos.
const photos = [
  { src: "/images/programs/leader-coach.jpg", alt: "A supervisor going over paperwork with a team member in a plant aisle" },
  { src: "/images/programs/manager-walk.jpg", alt: "A manager and a team member walking an aisle of warehouse racking together" },
  { src: "/images/programs/safety-briefing.jpg", alt: "A leader in a high-visibility vest briefing a crew in safety gear" },
  { src: "/images/programs/performance-floor.jpg", alt: "A manager explaining the operation from a walkway above the production floor" },
];

const AUTO_MS = 6000;

/**
 * The four programs in one big panel over the satin shader. A numbered pill
 * list picks the program; the photo changes through the shader and the
 * detail card re-sets itself. It steps through the programs on its own
 * until someone chooses one.
 */
export function Programs() {
  const root = useRef<HTMLElement>(null);
  const detail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const program = all[active];

  useReveal(root);

  // side tab and panel entrance
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from("[data-panel]", {
          clipPath: "inset(8% 6% 0% 6% round 40px)",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 95%", end: "top 25%", scrub: true },
        });
      });
    },
    { scope: root },
  );

  // auto-advance while the section is on screen and nobody has chosen
  useEffect(() => {
    if (!auto || window.matchMedia(MQ.reduce).matches) return;
    let timer = 0;
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: "top 60%",
      end: "bottom 40%",
      onToggle: (self) => {
        window.clearInterval(timer);
        if (self.isActive) timer = window.setInterval(() => setActive((i) => (i + 1) % all.length), AUTO_MS);
      },
    });
    if (st.isActive) timer = window.setInterval(() => setActive((i) => (i + 1) % all.length), AUTO_MS);
    return () => {
      st.kill();
      window.clearInterval(timer);
    };
  }, [auto]);

  // the detail card re-sets itself and the progress bar runs
  useGSAP(
    () => {
      const reduce = window.matchMedia(MQ.reduce).matches;
      if (reduce) return;
      gsap.fromTo(
        detail.current!.querySelectorAll("[data-swap]"),
        { y: 26, opacity: 0, filter: "blur(6px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.8, stagger: 0.06, ease: "expo.out" },
      );
      gsap.fromTo(
        "[data-active] [data-progress]",
        { scaleX: 0 },
        { scaleX: auto ? 1 : 0, duration: auto ? AUTO_MS / 1000 : 0, ease: "none" },
      );
    },
    { scope: root, dependencies: [active, auto] },
  );

  const choose = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <section ref={root} id="programs" className="scroll-mt-24 px-3 py-6 sm:px-6" aria-labelledby="programs-title">
      <div data-panel className="grain relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px] border border-white/10 bg-coal sm:rounded-[40px]">
        <GlowCanvas palette="ink" />

        {/* side tab */}
        <div className="absolute top-0 bottom-0 left-0 hidden w-16 items-center justify-center border-r border-white/10 xl:flex">
          <span className="eyebrow -rotate-90 whitespace-nowrap text-white/60">
            <Spark className="size-3 text-gold" /> The Deckplate System programs
          </span>
        </div>

        <div className="relative px-5 py-12 sm:px-10 sm:py-16 xl:pl-28">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <h2 id="programs-title" data-split className="display text-[clamp(2.3rem,4.6vw,4.4rem)]">
              Leadership <Mark>development</Mark> for manufacturers: four programs, one way of leading
            </h2>
            <div className="max-w-md lg:justify-self-end">
              <p data-fade className="text-lg leading-relaxed text-white/70">
                The Deckplate is the most important place in manufacturing: the floor where the work actually
                happens. Every program in The Deckplate System is about leading there.
              </p>
              <p data-fade className="mt-4 text-lg leading-relaxed text-white/70">
                Each one runs as three-hour sessions about a week apart, with a field assignment on the
                participant’s own shift in between.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.1fr)_minmax(0,0.85fr)]">
            {/* the list */}
            <ol className="flex flex-col gap-2.5" aria-label="Programs">
              {all.map((p, i) => {
                const on = i === active;
                return (
                  <li key={p.name} data-fade {...(on ? { "data-active": "" } : {})}>
                    <button
                      type="button"
                      onClick={() => choose(i)}
                      onMouseEnter={() => window.matchMedia(MQ.finePointer).matches && choose(i)}
                      aria-pressed={on}
                      className={`group relative flex w-full items-center gap-4 overflow-hidden rounded-full border py-2 pr-2 pl-2 text-left transition-colors duration-500 ${
                        on ? "border-gold bg-gold text-ink" : "border-white/12 bg-white/[0.03] text-white hover:border-white/30"
                      }`}
                    >
                      <span
                        className={`grid size-11 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors duration-500 ${
                          on ? "bg-ink text-white" : "bg-white/8 text-white/70"
                        }`}
                      >
                        {p.number}
                      </span>
                      <span className="flex-1 text-lg font-semibold tracking-tight sm:text-xl">{p.name}</span>
                      <span
                        className={`grid size-11 shrink-0 place-items-center rounded-full transition-all duration-500 ${
                          on ? "rotate-0 bg-ink text-gold" : "rotate-45 bg-white/8 text-white"
                        }`}
                      >
                        <ArrowSwap className="size-4" />
                      </span>
                      {on && (
                        <span
                          data-progress
                          aria-hidden
                          className="absolute inset-x-6 bottom-0 h-[3px] origin-left scale-x-0 rounded-full bg-ink/40"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
              <li data-fade className="mt-auto hidden pt-6 lg:block">
                <p className="text-sm text-white/50">
                  Hover or tap a program. {all.length} programs, all delivered on site.
                </p>
              </li>
            </ol>

            {/* the photo */}
            <div data-fade className="relative">
              <GLPhoto
                photos={photos}
                active={active}
                sizes="(min-width: 1024px) 34vw, 100vw"
                className="aspect-[4/3] rounded-[28px] lg:aspect-auto lg:h-full lg:min-h-[460px]"
                cursor="Explore"
              />
              <Link
                href={program.href}
                className="absolute inset-0 rounded-[28px]"
                aria-label={`Explore ${program.name}`}
                data-cursor="Explore"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 flex flex-wrap items-center gap-2 pr-4">
                <span className="rounded-full bg-gold px-4 py-2 text-xs font-bold whitespace-nowrap text-ink sm:text-sm">{program.name}</span>
                <span className="rounded-full bg-ink/70 px-4 py-2 text-xs font-medium whitespace-nowrap backdrop-blur-md sm:text-sm">
                  {program.format}
                </span>
              </div>
            </div>

            {/* the detail */}
            <div className="flex flex-col gap-5">
              <div
                ref={detail}
                data-fade
                className="spot spot-light flex flex-1 flex-col rounded-[28px] bg-white p-6 text-ink sm:p-7"
                aria-live="polite"
              >
                <p data-swap className="text-[1.0625rem] leading-relaxed font-medium">
                  {program.summary}
                </p>
                <dl className="mt-6 space-y-4 border-t border-ink/10 pt-5 text-sm">
                  <div data-swap>
                    <dt className="text-navy-2">For</dt>
                    <dd className="mt-0.5 font-semibold">{program.audience}</dd>
                  </div>
                  <div data-swap>
                    <dt className="text-navy-2">Leaves with</dt>
                    <dd className="mt-0.5 font-semibold">{program.leavesWith}</dd>
                  </div>
                </dl>
                <div data-swap className="mt-auto pt-6">
                  <Button href={program.href} tone="dark">
                    Explore the program
                  </Button>
                </div>
              </div>

              <Link
                href="/contact"
                data-fade
                className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-[28px] bg-gold p-6 text-ink"
              >
                <span>
                  <span className="block text-xl leading-tight font-semibold tracking-tight">Not sure which one fits?</span>
                  <span className="mt-1 block text-sm text-ink/75">Tell Steven who you want to develop.</span>
                </span>
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink text-gold transition-transform duration-500 ease-(--ease-back) group-hover:scale-110">
                  <ArrowSwap className="size-5" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
