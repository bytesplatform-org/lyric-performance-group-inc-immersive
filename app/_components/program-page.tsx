"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { contact } from "../content";
import { programDetails, type ProgramDetail } from "../program-content";
import { CrossRibbons } from "./cross-ribbons";
import { gsap, useGSAP, MQ } from "./gsap";
import { PageHero } from "./page-hero";
import { entranceDelay } from "./page-transition";
import { Photo } from "./photo";
import { useReveal } from "./reveal";
import { Cta } from "./sections";
import { ArrowSwap, Button, CircleBadge, Mark, Spark } from "./ui";

/**
 * One program page: hero, ribbons, the program in numbers, the program's own
 * signature section, its sessions as a stack of cards, then what people
 * leave with, the calendar and the other three programs. No WebGL.
 */
export function ProgramPage({
  d,
  title,
  tagline,
  signature,
  overlay,
  ctaTitle,
}: {
  d: ProgramDetail;
  title: ReactNode;
  tagline: string;
  /** the section that belongs to this program alone */
  signature: ReactNode;
  /** something laid over the hero photo */
  overlay?: ReactNode;
  ctaTitle: ReactNode;
}) {
  return (
    <>
      <PageHero
        crumb={d.program.name}
        title={title}
        tagline={tagline}
        intro={d.intro}
        actions={
          <>
            <Button href="/contact">Request a consultation</Button>
            <Button href="#sessions" tone="ghost">
              See the sessions
            </Button>
            <Button href={contact.phoneHref} tone="ghost">
              {contact.phone}
            </Button>
          </>
        }
        aside={<HeroAside d={d} overlay={overlay} />}
      />
      <CrossRibbons label={`Tools taught in ${d.program.name}: ${d.tools.join(", ")}.`} white={d.tools} gold={d.words} />
      <Glance d={d} />
      {signature}
      <Sessions d={d} />
      <Takeaway d={d} />
      <ServiceArea d={d} />
      <Cta shader={false} kicker={d.ctaKicker} title={ctaTitle} />
    </>
  );
}

/* ------------------------------------------------------------------ hero */

function HeroAside({ d, overlay }: { d: ProgramDetail; overlay?: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const at = 1.3 + entranceDelay();
        gsap.from("[data-aside-chip]", { y: 30, opacity: 0, duration: 0.9, stagger: 0.12, ease: "back.out(1.6)", delay: at });
        gsap.from("[data-aside-badge]", { scale: 0, rotate: -120, duration: 1.1, ease: "back.out(1.5)", delay: at + 0.1 });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative mx-auto w-full max-w-[480px] lg:mr-0">
      <Photo onLoad src={d.image} alt={d.imageAlt} sizes="(min-width: 1024px) 480px, 90vw" className="aspect-[4/5] rounded-[32px]" />
      {overlay}
      <div
        data-aside-chip
        className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-[20px] bg-white py-3 pr-3 pl-5 text-ink"
      >
        <span>
          <span className="block text-sm text-navy-2">You leave with</span>
          <span className="block font-semibold tracking-tight">{d.leaves.name}</span>
        </span>
        <span className="wide grid size-11 shrink-0 place-items-center rounded-full bg-gold text-sm font-extrabold text-ink">
          {d.program.number}
        </span>
      </div>
      <span
        data-aside-chip
        className="float-y absolute top-6 -right-3 rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink shadow-[0_14px_40px_-12px_rgb(239_184_63/0.7)] sm:-right-6"
      >
        {d.program.format}
      </span>
      <div data-aside-badge className="absolute -top-12 -left-12 hidden text-white sm:block">
        <CircleBadge
          text={`The Deckplate System • Program ${d.program.number} of 04 • `}
          href="#sessions"
          label="Jump to the sessions"
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------- program at a glance */

function Glance({ d }: { d: ProgramDetail }) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  return (
    <section ref={root} aria-label={`${d.program.name} at a glance`} className="px-3 pt-4 pb-20 sm:px-6 sm:pb-28">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-10 grid gap-6 px-2 lg:grid-cols-[1fr_1.3fr] lg:items-end">
          <p data-fade className="eyebrow text-white/60">
            <Spark className="size-3 text-gold" /> {d.audienceLabel ?? "Who it’s for"}
          </p>
          <p data-fade className="text-[clamp(1.3rem,2.1vw,1.8rem)] leading-[1.35] font-medium tracking-[-0.015em]">
            {d.audience}
          </p>
        </div>
        <div
          data-pop
          className="spot grid grid-cols-2 overflow-hidden rounded-[28px] border border-white/10 bg-coal lg:grid-cols-4"
        >
          {d.stats.map((s, i) => (
            <div
              key={s.label}
              className={`relative p-6 sm:p-9 ${i % 2 ? "border-l border-white/10" : ""} ${i > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
            >
              <p className="wide flex items-baseline text-[clamp(2.6rem,5vw,4.4rem)] leading-none font-extrabold tracking-[-0.04em]">
                <span data-count={s.value}>{s.value}</span>
                {s.after && <span className="text-[0.5em] text-gold">{s.after}</span>}
              </p>
              <p className="mt-3 max-w-[24ch] text-sm leading-snug text-white/60">{s.label}</p>
              {i === 0 && <Spark className="twinkle absolute top-5 right-5 size-5 text-gold" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- sessions */

/** The sessions as cards that stack: each one slides over the last, which sinks back. */
function Sessions({ d }: { d: ProgramDetail }) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktopMotion, () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-session]");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          // only once the next card is about to land: the card sinks back a little and its
          // contents fade, while its own solid background keeps the cards behind it hidden
          const article = card.firstElementChild as HTMLElement;
          const scrub = { trigger: next, start: "top 65%", end: `top ${110 + (i + 1) * 18}px`, scrub: true };
          gsap.to(article, { scale: 0.95, ease: "none", scrollTrigger: scrub });
          gsap.to(article.children, { opacity: 0.25, ease: "none", scrollTrigger: scrub });
        });
      });
      mm.add(MQ.mobileMotion, () => {
        gsap.utils.toArray<HTMLElement>("[data-session]").forEach((card) => {
          gsap.from(card, { y: 60, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 90%", once: true } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="sessions"
      className="scroll-mt-24 px-3 pb-24 sm:px-6 sm:pb-32"
      aria-labelledby="sessions-title"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-14 grid gap-6 px-2 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 id="sessions-title" data-split className="display text-[clamp(2.6rem,6vw,5.6rem)]">
            {d.topic}, session by <Mark>session</Mark>
          </h2>
          <p data-fade className="max-w-md text-lg leading-relaxed text-white/70">
            {d.sessionsIntro}
          </p>
        </div>

        <ol className="grid gap-5 lg:gap-0">
          {d.sessions.map((s, i) => (
            <li
              key={s.title}
              data-session
              className="lg:sticky lg:pb-6"
              style={{ top: `${110 + i * 18}px` }}
            >
              <article className="spot group relative grid origin-top gap-8 overflow-hidden rounded-[32px] border border-white/10 bg-coal p-6 sm:p-10 lg:min-h-[440px] lg:grid-cols-[0.55fr_1.4fr_1fr] lg:gap-10">
                <div className="flex items-start justify-between gap-4 lg:flex-col lg:justify-between">
                  <span
                    aria-hidden
                    className="wide text-[clamp(4rem,9vw,8rem)] leading-[0.8] font-extrabold tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgb(239_184_63)] transition-colors duration-700 group-hover:text-gold"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-white/75">
                    {s.tag}
                  </span>
                </div>
                <div>
                  <p className="sr-only">Session {i + 1}</p>
                  <h3 className="wide text-[clamp(1.6rem,2.8vw,2.5rem)] leading-[1.02] font-extrabold tracking-[-0.03em]">
                    {s.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/70">{s.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tools">
                    {s.tools.map((t) => (
                      <li key={t} className="rounded-full bg-white/[0.07] px-3 py-1.5 text-sm text-white/85">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                {s.field ? (
                  <div className="self-end rounded-[24px] bg-gold p-6 text-ink">
                    <p className="text-sm font-semibold text-ink/70">Before the next session</p>
                    <p className="mt-1 text-xl font-bold tracking-tight">{s.field.title}</p>
                    <ul className="mt-4 grid gap-2.5">
                      {s.field.items.map((it) => (
                        <li key={it} className="flex gap-2.5 text-[0.95rem] leading-snug">
                          <Spark className="mt-1 size-3 shrink-0" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="self-end rounded-[24px] border border-gold/40 p-6">
                    <p className="text-sm font-semibold text-gold">The last session</p>
                    <p className="mt-1 text-xl font-bold tracking-tight">Graduation</p>
                    <p className="mt-3 text-[0.95rem] leading-snug text-white/70">
                      Each person leaves with the {d.leaves.name} and a date to come back and review it.
                    </p>
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------- what they take away */

function Takeaway({ d }: { d: ProgramDetail }) {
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
        // the document tips upright as it arrives and its lines tick off one by one
        gsap.fromTo(
          "[data-doc]",
          { rotate: -9, y: 80 },
          { rotate: -2, y: 0, ease: "none", scrollTrigger: { trigger: "[data-doc]", start: "top bottom", end: "center 60%", scrub: true } },
        );
        gsap.from("[data-doc-line]", {
          opacity: 0,
          x: -20,
          stagger: 0.12,
          duration: 0.7,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-doc]", start: "top 70%", once: true },
        });
        gsap.from("[data-doc-tick]", {
          scale: 0,
          stagger: 0.12,
          duration: 0.6,
          ease: "back.out(2.4)",
          delay: 0.2,
          scrollTrigger: { trigger: "[data-doc]", start: "top 70%", once: true },
        });

        // the calendar line draws across and each date lands as the line reaches it
        const tl = gsap.timeline({ scrollTrigger: { trigger: "[data-cal]", start: "top 80%", end: "bottom 60%", scrub: true } });
        tl.fromTo("[data-cal-line]", { scaleX: 0, scaleY: 0 }, { scaleX: 1, scaleY: 1, ease: "none", duration: 1 });
        gsap.utils.toArray<HTMLElement>("[data-cal-step]").forEach((step, i, all) => {
          tl.from(step, { opacity: 0.15, y: 20, duration: 0.25, ease: "none" }, (i / all.length) * 0.9);
          tl.from(step.querySelector("[data-cal-dot]"), { scale: 0, duration: 0.15, ease: "none" }, (i / all.length) * 0.9);
        });
      });
    },
    { scope: root },
  );

  const others = programDetails.filter((o) => o.program.href !== d.program.href);

  return (
    <section ref={root} className="light relative" aria-labelledby="takeaway-title">
      <div data-sheet className="origin-top rounded-t-[40px] bg-fog px-5 pt-20 pb-20 text-ink sm:px-8 sm:pt-28 sm:pb-28">
        <div className="mx-auto max-w-[1240px]">
          {/* what they leave with */}
          <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
            <div>
              <p data-fade className="eyebrow mb-5 text-navy-2">
                <Spark className="size-3 text-gold" /> What you get
              </p>
              <h2 id="takeaway-title" data-split className="display text-[clamp(2.5rem,5.6vw,5.2rem)]">
                Built in the room, <Mark dark>used on the floor</Mark>
              </h2>
              <p data-fade className="mt-6 max-w-xl text-lg leading-relaxed text-navy-2">
                {d.leaves.text}
              </p>
              <blockquote data-fade className="mt-10 border-l-2 border-gold pl-5">
                <p className="text-xl leading-snug font-semibold tracking-tight">“{d.quote}”</p>
                <footer className="mt-2 text-sm text-navy-2">From the {d.program.name} curriculum</footer>
              </blockquote>
            </div>

            <div className="relative mx-auto w-full max-w-[460px]">
              <div
                data-doc
                className="group relative overflow-hidden rounded-[28px] bg-white p-7 shadow-[0_40px_80px_-40px_rgb(17_58_122/0.45)] sm:p-9"
              >
                <span aria-hidden className="fold bg-gold" />
                <p className="text-sm font-semibold text-navy-2">{d.program.name}</p>
                <p className="wide mt-1 pr-12 text-[clamp(1.7rem,3vw,2.3rem)] leading-[1.02] font-extrabold tracking-[-0.03em]">
                  {d.leaves.name}
                </p>
                <ul className="mt-7 grid gap-3.5 border-t border-ink/10 pt-6">
                  {d.leaves.items.map((it) => (
                    <li key={it} data-doc-line className="flex items-start gap-3 leading-snug">
                      <span data-doc-tick className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-ink text-gold">
                        <svg viewBox="0 0 12 12" className="size-2.5" aria-hidden>
                          <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex items-center justify-between border-t border-dashed border-ink/20 pt-5 text-sm text-navy-2">
                  <span>Reviewed at Day 30</span>
                  <Spark className="size-4 text-gold spin-slower" />
                </div>
              </div>
            </div>
          </div>

          {/* the calendar */}
          <div className="mt-28 sm:mt-36">
            <h3 data-split className="display max-w-3xl text-[clamp(2.1rem,4.4vw,3.8rem)]">
              It doesn’t end at <Mark dark>graduation</Mark>
            </h3>
            <ol
              data-cal
              className="relative mt-14 grid gap-10 pl-8 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))] lg:gap-6 lg:pt-10 lg:pl-0"
              style={{ ["--n" as string]: d.timeline.length }}
            >
              <span aria-hidden className="absolute top-0 bottom-0 left-[7px] w-px bg-ink/15 lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto" />
              <span
                aria-hidden
                data-cal-line
                className="absolute top-0 bottom-0 left-[7px] w-px origin-top bg-gold lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-[2px] lg:w-auto lg:origin-left"
              />
              {d.timeline.map((t) => (
                <li key={t.when + t.title} data-cal-step className="relative">
                  <span
                    data-cal-dot
                    aria-hidden
                    className="absolute top-1 -left-8 size-[15px] rounded-full border-[3px] border-fog bg-gold ring-1 ring-gold lg:-top-10 lg:left-0"
                  />
                  <p className="wide text-sm font-extrabold tracking-tight text-gold-2">{t.when}</p>
                  <p className="mt-2 text-xl font-bold tracking-tight">{t.title}</p>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-navy-2">{t.text}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* the rest of the system */}
          <div className="mt-28 sm:mt-36">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h3 data-split className="display max-w-3xl text-[clamp(2.1rem,4.4vw,3.8rem)]">
                One of four, <Mark dark>one system</Mark>
              </h3>
              <div data-fade>
                <Button href="/deckplate-system" tone="dark">
                  How the four fit together
                </Button>
              </div>
            </div>
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {others.map((o) => (
                <li key={o.program.href} data-pop>
                  <Link
                    href={o.program.href}
                    className="spot spot-light group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white p-3 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(17_58_122/0.45)]"
                  >
                    <span className="relative block aspect-[16/10] overflow-hidden rounded-[20px] bg-coal">
                      <Image
                        src={o.image}
                        alt={o.imageAlt}
                        fill
                        sizes="(min-width: 768px) 30vw, 100vw"
                        className="object-cover transition-transform duration-[1.2s] ease-(--ease-out) group-hover:scale-110"
                      />
                      <span className="wide absolute top-3 left-3 grid size-10 place-items-center rounded-full bg-gold text-sm font-extrabold text-ink">
                        {o.program.number}
                      </span>
                    </span>
                    <span className="flex flex-1 flex-col p-4 pt-5">
                      <span className="flex items-center justify-between gap-3">
                        <span className="wide text-xl font-extrabold tracking-[-0.02em]">{o.program.name}</span>
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
                          <ArrowSwap className="size-3.5" />
                        </span>
                      </span>
                      <span className="mt-2 text-[0.95rem] leading-relaxed text-navy-2">{o.program.summary}</span>
                      <span className="mt-auto pt-4 text-sm font-semibold">{o.program.format}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- service area */

/** Where the program is delivered, on the same light sheet, just above the closing banner. */
function ServiceArea({ d }: { d: ProgramDetail }) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  return (
    <section ref={root} className="light bg-fog px-5 pb-20 text-ink sm:px-8 sm:pb-28" aria-labelledby="area-title">
      <div className="mx-auto grid max-w-[1240px] gap-6 border-t border-ink/10 pt-16 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
        <h2 id="area-title" data-split className="display text-[clamp(2.1rem,4.4vw,3.8rem)]">
          {d.area.title}
        </h2>
        <p data-fade className="max-w-xl text-lg leading-relaxed text-navy-2">
          {d.area.text}
        </p>
      </div>
    </section>
  );
}
