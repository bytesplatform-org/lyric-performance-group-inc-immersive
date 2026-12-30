"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { contact, fractional, industries, roles } from "../content";
import { CrossRibbons } from "./cross-ribbons";
import { gsap, useGSAP, MQ } from "./gsap";
import { PageHero } from "./page-hero";
import { entranceDelay } from "./page-transition";
import { Photo } from "./photo";
import { useReveal } from "./reveal";
import { Cta } from "./sections";
import { ArrowSwap, Button, Mark, Spark } from "./ui";

/**
 * Fractional Executive Services: a secondary offering, so it lives off the
 * main nav and points back to The Deckplate System. Same language as the other
 * inner pages, no WebGL.
 */
export function FractionalPage() {
  return (
    <>
      <PageHero
        crumb="Fractional Executive Services"
        title={
          <>
            Fractional Operations Executive for <Mark>Wisconsin</Mark> Manufacturers
          </>
        }
        tagline="Strategic capacity without the full-time overhead"
        intro={fractional.summary}
        actions={
          <>
            <Button href="/contact">Talk to Steven</Button>
            <Button href={contact.phoneHref} tone="ghost">
              {contact.phone}
            </Button>
          </>
        }
        aside={<Roster />}
      />
      <CrossRibbons
        label={`${fractional.does.map((d) => d.title).join(", ")}. Industries: ${industries.join(", ")}.`}
        white={industries}
        gold={fractional.does.map((d) => d.title)}
      />
      <Does />
      <Advantage />
      <Alongside />
      <Cta
        shader={false}
        kicker="Partner with Lyric"
        title={
          <>
            Discuss your <Mark>executive needs</Mark>
          </>
        }
        text="From deckplate leadership development to fractional executive support."
        action="Talk to Steven"
      />
    </>
  );
}

/* ------------------------------------------------------------------ hero */

/** The roles Steven has held, filled in one after another like a duty roster. */
function Roster() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ delay: 0.45 + entranceDelay() });
        tl.from(root.current, { y: 60, rotate: 3, opacity: 0, duration: 1.2, ease: "expo.out" })
          .from("[data-role]", { x: -18, opacity: 0, stagger: 0.12, duration: 0.7, ease: "expo.out" }, 0.45)
          .from("[data-tick]", { scale: 0, rotate: -90, stagger: 0.12, duration: 0.6, ease: "back.out(2)" }, 0.6)
          .from("[data-stamp]", { scale: 1.6, rotate: -18, opacity: 0, duration: 0.7, ease: "back.out(1.6)" }, 1.3);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative mx-auto w-full max-w-[460px] lg:mr-0">
      <div className="relative overflow-hidden rounded-[28px] bg-white p-7 text-ink sm:p-9">
        <span aria-hidden className="fold bg-gold" />
        <div className="flex items-center gap-4 pr-10">
          <span className="relative size-14 shrink-0 overflow-hidden rounded-full bg-coal">
            <Image src="/images/portrait.jpg" alt="Steven Wieske" fill sizes="56px" className="object-cover object-top" />
          </span>
          <span className="leading-tight">
            <span className="block font-semibold tracking-tight">Steven Wieske</span>
            <span className="block text-sm text-navy-2">Managing Principal</span>
          </span>
        </div>

        <p className="mt-7 text-sm font-semibold text-navy-2">Roles he has held</p>
        <ul className="mt-3 border-t border-dashed border-ink/20">
          {roles.map((r) => (
            <li key={r} className="flex items-center justify-between gap-4 border-b border-dashed border-ink/20 py-3">
              <span data-role className="text-lg font-semibold tracking-tight">
                {r}
              </span>
              <span data-tick className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-gold">
                <Spark className="size-3" />
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm leading-relaxed text-navy-2">
          20+ years across {industries.length} industries, now available to your business part time.
        </p>
      </div>
      <span
        data-stamp
        className="absolute -bottom-4 -left-3 rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink shadow-[0_14px_40px_-12px_rgb(239_184_63/0.7)] sm:-left-6"
      >
        U.S. Navy veteran
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ does */

function Does() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section ref={root} className="px-5 pt-10 pb-20 sm:px-8 sm:pb-28" aria-labelledby="does-title">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h2 id="does-title" data-split className="display text-[clamp(2.6rem,6vw,5.6rem)]">
            Senior leadership, <Mark>part time</Mark>
          </h2>
          <p data-fade className="max-w-md text-lg leading-relaxed text-white/70 lg:justify-self-end">
            Specific executive roles and deckplate support built on Navy NCO principles of discipline, accountability,
            and execution.
          </p>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {fractional.does.map((f) => (
            <li
              key={f.title}
              data-pop
              className="spot group relative flex min-h-[300px] flex-col justify-between gap-10 overflow-hidden rounded-[28px] border border-white/10 bg-coal p-7 transition-colors duration-500 hover:border-gold/50 sm:p-9"
            >
              <div>
                <h3 className="text-[clamp(1.6rem,2.4vw,2rem)] leading-[1.1] font-semibold tracking-[-0.03em]">{f.title}</h3>
                <p className="mt-4 leading-relaxed text-white/65">{f.text}</p>
              </div>
              <p className="flex items-center gap-3 border-t border-white/10 pt-5 text-sm font-semibold text-gold">
                <Spark className="size-3.5 shrink-0 transition-transform duration-700 group-hover:rotate-180" />
                {f.proof}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- advantage */

/** The client's advantage paragraph beside the NCO principles, each brightening as it passes the middle of the screen. */
function Advantage() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          "[data-sheet]",
          { borderTopLeftRadius: "120px", borderTopRightRadius: "120px", scaleX: 0.94 },
          {
            borderTopLeftRadius: "40px",
            borderTopRightRadius: "40px",
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 30%", scrub: true },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-principle]").forEach((row) => {
          const scrub = { trigger: row, start: "top 85%", end: "top 55%", scrub: true };
          gsap.fromTo(row, { opacity: 0.25 }, { opacity: 1, ease: "none", scrollTrigger: scrub });
          gsap.fromTo(row.querySelector("[data-rule]"), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: scrub });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="light relative" aria-labelledby="advantage-title">
      <div data-sheet className="origin-top rounded-t-[40px] bg-fog px-5 pt-20 pb-24 text-ink sm:px-8 sm:pt-28 sm:pb-28">
        <div className="mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="advantage-title" data-split className="display text-[clamp(2.6rem,5.4vw,4.8rem)]">
              The fractional <Mark dark>advantage</Mark>
            </h2>
            <p data-fade className="mt-8 max-w-lg text-lg leading-relaxed text-navy-2">
              {fractional.advantage}
            </p>
            <figure data-fade className="relative mt-10">
              <Photo
                src="/images/plant-leaders.jpg"
                alt="Two men in hard hats and high-visibility vests going over a tablet together in a plant"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[3/2] rounded-[28px]"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink">
                Scales up or down as you need
              </figcaption>
            </figure>
          </div>

          <div>
            <p data-fade className="flex items-center gap-3 text-sm font-semibold text-navy-2">
              <Spark className="size-3.5 text-gold" /> Built on Navy NCO principles
            </p>
            <ul className="mt-4">
              {fractional.principles.map((p) => (
                <li key={p.name} data-principle className="relative py-8 sm:py-10">
                  <h3 className="wide text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] font-extrabold tracking-[-0.035em]">
                    {p.name}
                  </h3>
                  <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-navy-2">{p.text}</p>
                  <span aria-hidden data-rule className="absolute inset-x-0 bottom-0 h-px origin-left bg-ink/15" />
                </li>
              ))}
            </ul>

            <div data-pop className="relative mt-12 overflow-hidden rounded-[28px] bg-gold p-7 sm:p-9">
              <p className="wide text-2xl font-extrabold tracking-[-0.03em]">What Steven’s work has produced</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {fractional.results.map((r) => (
                  <li key={r} className="flex gap-3 leading-snug font-medium">
                    <Spark className="mt-1 size-3.5 shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- alongside */

/** The Deckplate System stays the main offer: a fractional role can sit next to it. */
function Alongside() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section ref={root} className="light bg-fog px-5 pb-24 text-ink sm:px-8 sm:pb-28" aria-labelledby="alongside-title">
      <Link
        href="/deckplate-system"
        data-pop
        className="group relative mx-auto grid max-w-[1240px] gap-8 overflow-hidden rounded-[32px] bg-white p-7 transition-colors duration-500 hover:bg-ink hover:text-white sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center"
      >
        <span>
          <span className="text-sm font-semibold text-navy-2 transition-colors duration-500 group-hover:text-white/60">
            Works well with
          </span>
          <span id="alongside-title" className="wide mt-3 block text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] font-extrabold tracking-[-0.04em]">
            The Deckplate System
          </span>
          <span className="mt-4 block max-w-xl text-lg leading-relaxed text-navy-2 transition-colors duration-500 group-hover:text-white/70">
            Our four training programs for supervisors, managers, safety and performance. A fractional role can run
            alongside them, so the habits taught in the classroom are led from the top.
          </span>
        </span>
        <span className="flex items-center gap-4 font-semibold lg:justify-self-end">
          See the programs
          <span className="grid size-14 place-items-center rounded-full bg-ink text-white transition-[background-color,color,rotate,scale] duration-500 ease-(--ease-back) group-hover:scale-110 group-hover:rotate-[360deg] group-hover:bg-gold group-hover:text-ink">
            <ArrowSwap className="size-5" />
          </span>
        </span>
      </Link>
    </section>
  );
}
