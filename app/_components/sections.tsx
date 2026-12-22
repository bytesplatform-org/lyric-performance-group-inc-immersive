"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { contact, facts, footerColumns, huddle, leader, legalLinks, ncoTools, programs, serviceArea } from "../content";
import { formatDate, postBodies, postHref } from "../post-content";
import { GLPhoto } from "./gl-photo";
import { GlowCanvas } from "./glow-canvas";
import { gsap, useGSAP, MQ } from "./gsap";
import { Marquee } from "./marquee";
import { Sheen } from "./sheen";
import { useReveal } from "./reveal";
import { Arrow, ArrowSwap, Asterisk, Button, CircleBadge, Clipboard, EmailText, Logo, Mark, Spark } from "./ui";

/* ----------------------------------------------------------------- ribbons */

/** Two crossing bands under the hero: the programs in gold, the facts in white. */
export function Ribbons() {
  const names = [leader.name, ...programs.map((p) => p.name)];
  return (
    <section aria-label="Programs and format" className="relative z-10 -mt-10 overflow-hidden py-14 sm:-mt-14 sm:py-20">
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[2.5deg] bg-white py-3 text-ink sm:py-4">
        <Marquee speed={48} reverse>
          {facts.map((f) => (
            <span key={f} className="flex items-center gap-6 pr-6 text-base font-semibold whitespace-nowrap sm:text-lg">
              {f}
              <Spark className="size-4 text-gold" />
            </span>
          ))}
        </Marquee>
      </div>
      <div className="relative -rotate-[2.5deg] bg-gold py-4 text-ink shadow-[0_20px_60px_-20px_rgb(201_165_90/0.45)] sm:py-5">
        <Marquee speed={36}>
          {names.map((n) => (
            <span
              key={n}
              className="wide flex items-center gap-8 pr-8 text-[clamp(1.6rem,3.6vw,3.2rem)] leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap"
            >
              {n}
              <Asterisk className="size-[0.7em] spin-slow" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- stats */

const stats = [
  { value: 4, before: "", after: "", label: "Programs in one leadership system" },
  { value: 3, before: "", after: "hr", label: "Sessions, about a week apart" },
  { value: 20, before: "", after: "+", label: "Years in plant and operations leadership" },
  { value: 30, before: "Day ", after: "", label: "First follow-up, 30 days after the program ends" },
];

export function Stats() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  return (
    <section ref={root} aria-label="At a glance" className="px-3 py-10 sm:px-6 sm:py-16">
      <div
        data-pop
        className="spot mx-auto grid max-w-[1240px] grid-cols-2 overflow-hidden rounded-[28px] border border-white/10 bg-coal lg:grid-cols-4"
      >
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`relative p-6 sm:p-9 ${i % 2 ? "border-l border-white/10" : ""} ${i > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            <p className="wide flex items-baseline text-[clamp(2.6rem,5vw,4.4rem)] leading-none font-extrabold tracking-[-0.04em]">
              {s.before && <span className="mr-2 text-[0.45em] font-bold text-white/60">{s.before.trim()}</span>}
              <span data-count={s.value}>{s.value}</span>
              {s.after && <span className="text-gold">{s.after}</span>}
            </p>
            <p className="mt-3 max-w-[22ch] text-sm leading-snug text-white/60">{s.label}</p>
            {i === 0 && <Spark className="twinkle absolute top-5 right-5 size-5 text-gold" />}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- about */

export function About() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.to("[data-float-a]", {
          yPercent: -18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.to("[data-float-b]", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="about-title">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <div>
            <p data-fade className="eyebrow mb-6 text-white/60">
              <Spark className="size-3 text-gold" /> Who we are
            </p>
            <h2 id="about-title" data-split className="text-[clamp(2rem,4.3vw,3.9rem)] leading-[1.04] font-semibold tracking-[-0.035em]">
              Lyric Performance Group delivers frontline leadership training for manufacturers,{" "}
              where the <Mark>work gets done.</Mark>
            </h2>
          </div>
          <div className="flex flex-col justify-end gap-7">
            <p data-fade className="text-lg leading-relaxed text-white/70">
              Based in Pewaukee, we serve manufacturers across {serviceArea}. Every engagement is delivered on site,
              tailored to the plant, and built to leave lasting capability, not dependence.
            </p>
            <ul className="flex flex-wrap gap-2">
              {facts.map((f) => (
                <li
                  key={f}
                  data-fade
                  className="rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-sm font-medium text-white/85"
                >
                  {f}
                </li>
              ))}
            </ul>
            <div data-fade>
              <Button href="/about" tone="light">
                About the firm
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:mt-20 md:grid-cols-[0.8fr_1.3fr_0.9fr] md:items-start">
          <div data-float-a className="relative md:mt-24">
            <GLPhoto
              photos={[{ src: "/images/about/performance-review.jpg", alt: "A plant manager pointing out the day's numbers on a performance dashboard" }]}
              sizes="(min-width: 768px) 26vw, 100vw"
              className="aspect-square rounded-[28px]"
            />
            <span className="absolute bottom-5 left-5 rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink">
              On site, at your plant
            </span>
          </div>

          <div className="relative">
            <GLPhoto
              photos={[{ src: "/images/about/shift-huddle.jpg", alt: "A manager leading a shift huddle with his team beside a safety, quality, delivery and cost board" }]}
              sizes="(min-width: 768px) 42vw, 100vw"
              className="aspect-[4/3] rounded-[28px] md:aspect-[5/6]"
            />
            <div className="absolute right-0 bottom-0 left-0 m-4 flex items-center justify-between gap-3 rounded-[20px] bg-gold py-3 pr-3 pl-5 text-ink">
              <span className="text-sm font-bold sm:text-base">Field assignments on your own shift</span>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-gold">
                <Spark className="size-4 spin-slower" />
              </span>
            </div>
            <Spark className="float-y absolute -top-6 -right-4 size-12 text-gold" />
          </div>

          <div data-float-b className="spot relative flex flex-col gap-5 rounded-[28px] border border-white/10 bg-coal p-6 md:mt-40">
            <p className="text-sm text-white/60">The start-of-shift huddle, from The Deckplate Leader</p>
            <ol className="flex flex-col gap-2">
              {huddle.map((h, i) => (
                <li
                  key={h}
                  className="flex items-center gap-3 rounded-full bg-white/[0.05] py-1.5 pr-4 pl-1.5 text-[0.95rem] font-semibold"
                >
                  <span className="grid size-8 place-items-center rounded-full bg-gold text-xs font-bold text-ink">
                    {i + 1}
                  </span>
                  {h}
                </li>
              ))}
            </ol>
            <p className="text-sm leading-relaxed text-white/60">
              Supervisors learn it in Session 3 and run it with their own crew.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- wide words */

/** The three pillars in very wide type, alternating solid and outlined. */
export function PillarsMarquee() {
  return (
    <section aria-label={leader.pillars.join(", ")} className="overflow-hidden py-10 sm:py-16">
      <Marquee speed={30}>
        {leader.pillars.map((p, i) => (
          <span
            key={p}
            aria-hidden
            className={`wide flex items-center gap-[0.35em] pr-[0.35em] text-[clamp(3.4rem,11vw,10.5rem)] leading-[1.05] font-extrabold tracking-[-0.045em] whitespace-nowrap ${
              i % 2 ? "text-transparent [-webkit-text-stroke:2px_rgb(255_255_255/0.55)]" : "text-white"
            }`}
          >
            {p}
            <Spark className="size-[0.45em] text-gold spin-slower" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}

/* ------------------------------------------------------------- how it runs */

type Step =
  | { kind: "session"; week: string; title: string; text: string }
  | { kind: "field"; title: string; text: string }
  | { kind: "follow"; title: string; text: string };

const steps: Step[] = [
  { kind: "session", week: "Week 1", title: leader.pillars[0], text: "Build the discipline, habits, and composure others can count on." },
  { kind: "field", title: "Field assignment", text: "Put the session to work on their own shift before the next one." },
  { kind: "session", week: "Week 2", title: leader.pillars[1], text: "Turn a group of individuals into a crew that trusts you and delivers for you." },
  { kind: "field", title: "Field assignment", text: "Another week of practice with their own crew." },
  { kind: "session", week: "Week 3", title: leader.pillars[2], text: "Execute the plan, solve problems at the source, and own the outcome." },
  { kind: "follow", title: "Day 30", text: "90 minutes, 30 days after the program ends, on site or on Teams, to review the 30-Day Action Plan." },
  { kind: "follow", title: "Day 60", text: "90 minutes, 60 days after the program ends, on site or on Teams, to keep the plan moving." },
];

export function HowItRuns() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktopMotion, () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth + 48;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: "[data-pin]",
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        tl.to(el, { x: () => -distance(), ease: "none" }, 0).fromTo(
          "[data-how-progress]",
          { scaleX: 0 },
          { scaleX: 1, ease: "none" },
          0,
        );
        // cards lean as they travel
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((card, i) => {
          gsap.fromTo(
            card,
            { rotate: i % 2 ? 4 : -4, y: 50 },
            {
              rotate: 0,
              y: 0,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                containerAnimation: tl,
                start: "left 100%",
                end: "left 55%",
                scrub: true,
              },
            },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="how-title">
      <div data-pin className="flex min-h-[100svh] flex-col justify-center overflow-hidden py-16 lg:h-svh lg:py-[clamp(1.5rem,5svh,2.5rem)]">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="how-title" data-split className="display text-[clamp(2.6rem,min(6vw,9svh),5.6rem)]">
            Taught in the room, <Mark>used on the shift</Mark>
          </h2>
          <p data-fade className="max-w-sm text-lg leading-relaxed text-white/70">
            The Deckplate Leader on a calendar: three sessions a week apart, field work in between, and follow-ups
            30 and 60 days after the program ends.
          </p>
        </div>

        <ol
          ref={track}
          className="mt-12 flex flex-col gap-4 px-5 sm:px-8 lg:mt-[clamp(1.5rem,5svh,3.5rem)] lg:max-h-[400px] lg:min-h-[260px] lg:w-max lg:flex-1 lg:flex-row lg:items-stretch lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))]"
        >
          {steps.map((step, i) => (
            <li
              key={i}
              data-step
              className={`group relative flex min-h-[230px] flex-col justify-between overflow-hidden rounded-[28px] p-7 lg:p-[clamp(1.25rem,3svh,1.75rem)] lg:w-[340px] ${
                step.kind === "session"
                  ? "bg-white text-ink"
                  : step.kind === "field"
                    ? "spot border border-dashed border-white/25 bg-slate text-white lg:w-[300px]"
                    : "bg-gold text-ink lg:w-[280px]"
              }`}
            >
              {step.kind === "session" && <span className="fold bg-gold" aria-hidden />}
              {step.kind === "session" && (
                <span
                  aria-hidden
                  className="wide pointer-events-none absolute right-6 bottom-16 text-[7rem] opacity-70 lg:opacity-100 lg:right-6 sm:text-[8.5rem] leading-none font-extrabold tracking-[-0.06em] text-cream transition-colors duration-500 group-hover:text-gold lg:bottom-[clamp(3.5rem,10svh,5rem)] lg:text-[min(10rem,20svh)]"
                >
                  {step.week.replace("Week ", "")}
                </span>
              )}
              {step.kind === "field" && (
                <Clipboard className="pointer-events-none absolute top-6 right-6 size-10 text-white/30 transition-colors duration-500 group-hover:text-gold" />
              )}
              <div className="relative">
                <p
                  className={`eyebrow ${step.kind === "session" ? "text-navy-2" : step.kind === "field" ? "text-white/60" : "text-ink/70"}`}
                >
                  {step.kind === "session" ? `${step.week} · 3 hours` : step.kind === "field" ? "Between sessions" : "After the program"}
                </p>
                <h3
                  className={`mt-4 leading-none font-semibold tracking-[-0.04em] ${
                    step.kind === "follow" ? "wide text-[3.4rem] font-extrabold" : "text-[2.3rem]"
                  }`}
                >
                  {step.title}
                </h3>
              </div>
              <p className={`relative text-[0.98rem] leading-relaxed ${step.kind === "session" ? "text-navy-2" : step.kind === "field" ? "text-white/70" : "text-ink/80"}`}>
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <div className="mx-auto mt-10 hidden w-full max-w-[1240px] px-8 lg:mt-[clamp(1rem,4svh,2.5rem)] lg:block" aria-hidden>
          <div className="h-[3px] rounded-full bg-white/10">
            <div data-how-progress className="h-full origin-left scale-x-0 rounded-full bg-gold" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- heritage */

export function Heritage() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // the light sheet slides up over the dark page with its corners rounding off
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
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="light relative" aria-labelledby="heritage-title">
      <div data-sheet className="origin-top rounded-t-[40px] bg-fog px-5 pt-20 pb-24 text-ink sm:px-8 sm:pt-28">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <h2 id="heritage-title" data-split className="display text-[clamp(2.6rem,6.4vw,6rem)]">
              Built on how <Mark dark>Navy NCOs</Mark> lead
            </h2>
            <p data-fade className="max-w-md text-lg leading-relaxed text-navy-2 lg:justify-self-end">
              Four NCO tools, adapted for the plant floor. Supervisors practice all four in The Deckplate Leader, then
              use them on their own shift.
            </p>
          </div>

          <div className="relative mt-12 grid gap-4 sm:grid-cols-2">
            {[
              {
                src: "/images/navy-chief.jpg",
                alt: "A U.S. Navy senior chief in dress whites standing at parade rest beside his ship",
                label: "Learned in the Navy",
              },
              {
                src: "/images/plant-leaders.jpg",
                alt: "Two men in hard hats and high-visibility vests going over a tablet together in a plant",
                label: "Used on the plant floor",
              },
            ].map((panel) => (
              <figure key={panel.src} data-fade className="relative">
                <GLPhoto
                  photos={[{ src: panel.src, alt: panel.alt }]}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/3] rounded-[28px] lg:aspect-[8/7]"
                />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink">
                  {panel.label}
                </figcaption>
              </figure>
            ))}
            <div className="pointer-events-none absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 sm:block">
              <CircleBadge
                text="From the deck • to the plant floor • "
                href="/about"
                label="About the firm"
                className="pointer-events-auto bg-ink text-white"
              />
            </div>
          </div>

          <div className="mt-16 grid gap-4 lg:grid-cols-[1fr_2fr]">
            <figure data-pop className="spot spot-light flex flex-col rounded-[28px] bg-white p-6">
              <div className="flex items-center gap-4">
                <Image
                  src="/images/portrait.jpg"
                  alt="Steven Wieske"
                  width={402}
                  height={540}
                  sizes="80px"
                  className="h-20 w-16 rounded-2xl object-cover"
                />
                <figcaption>
                  <span className="block text-lg font-semibold tracking-tight">Steven Wieske</span>
                  <span className="text-sm text-navy-2">Managing Principal</span>
                </figcaption>
              </div>
              <p className="mt-5 text-[0.98rem] leading-relaxed text-navy-2">
                More than 20 years leading manufacturing operations across multiple sites, from the plant floor to
                the executive suite, including roles as Plant Manager and Director of Operations. He served in the
                U.S. Navy and deployed three times aboard guided-missile cruisers. That service shaped the
                discipline, accountability and people development at the core of every program he teaches. Lyric Performance
                Group is veteran-owned and based in Pewaukee, Wisconsin.
              </p>
              <div className="mt-auto pt-6">
                <Button href="/about" tone="dark">
                  About the firm
                </Button>
              </div>
            </figure>

            <ul className="grid gap-4 sm:grid-cols-2" style={{ perspective: "1000px" }}>
              {ncoTools.map((tool) => (
                <li
                  key={tool.name}
                  data-pop
                  data-tilt
                  className="group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[28px] border border-ink/8 bg-white p-6 transition-colors duration-500 hover:bg-ink hover:text-white"
                >
                  <span className="fold bg-cream transition-colors duration-500 group-hover:bg-gold" aria-hidden />
                  <Spark className="size-6 text-gold transition-transform duration-700 group-hover:rotate-180" />
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight">{tool.name}</h3>
                    {tool.navy && (
                      <p className="mt-2 inline-flex rounded-full bg-cream px-3 py-1 text-sm font-semibold text-navy transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                        Adapted from Navy {tool.navy}
                      </p>
                    )}
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-navy-2 transition-colors duration-500 group-hover:text-white/70">
                      {tool.does}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- fractional */

/** A short band pointing to Fractional Executive Services, the offer beside The Deckplate System. */
export function FractionalBand() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  return (
    <section ref={root} className="light bg-fog px-5 pb-20 text-ink sm:px-8 sm:pb-24" aria-labelledby="fractional-title">
      <div
        data-pop
        className="relative mx-auto grid max-w-[1240px] gap-8 overflow-hidden rounded-[32px] bg-ink p-7 text-white sm:p-12 lg:grid-cols-[1.5fr_auto] lg:items-end lg:gap-16"
      >
        <Sheen />
        <span aria-hidden className="fold bg-gold" />
        <div className="relative">
          <p className="eyebrow text-white/70">
            <Spark className="size-3 text-gold" /> Also from Lyric
          </p>
          <h2 id="fractional-title" className="wide mt-5 text-[clamp(2rem,4vw,3.4rem)] leading-[1.02] font-extrabold tracking-[-0.04em]">
            Senior operations leadership, part time
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
            Fractional Executive Services brings experienced operational leadership into your business on a part-time
            basis, to guide strategy, stabilize operations and strengthen leadership teams. It can run alongside
            The Deckplate System or on its own.
          </p>
        </div>
        <div className="relative">
          <Button href="/fractional-executive-services">Explore Fractional Services</Button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- posts */

export function Posts() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  return (
    <section ref={root} className="light bg-fog px-5 pb-24 text-ink sm:px-8" aria-labelledby="posts-title">
      <div className="mx-auto max-w-[1240px] border-t border-ink/10 pt-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="posts-title" data-split className="display text-[clamp(2.4rem,5vw,4.6rem)]">
            Notes from the <Mark>Deckplate</Mark>
          </h2>
          <div data-fade>
            <Button href="/blog" tone="outline">
              All articles
            </Button>
          </div>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {postBodies.slice(0, 3).map((post) => (
            <li key={post.slug} data-pop>
              <Link
                href={postHref(post.slug)}
                className="group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-[28px] bg-white p-7 transition-colors duration-500 hover:bg-gold"
              >
                <span className="flex items-center justify-between">
                  <span className="rounded-full bg-fog px-3 py-1.5 text-xs font-semibold transition-colors duration-500 group-hover:bg-ink group-hover:text-white">
                    {formatDate(post.date)}
                  </span>
                  <span className="grid size-12 place-items-center rounded-full bg-ink text-white transition-transform duration-500 ease-(--ease-back) group-hover:scale-110 group-hover:rotate-[360deg]">
                    <ArrowSwap className="size-4" />
                  </span>
                </span>
                <span className="mt-10 block text-[1.6rem] leading-[1.12] font-semibold tracking-[-0.03em]">
                  {post.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------- cta */

export function Cta({
  kicker = "Ready when your team is",
  title = (
    <>
      Bring frontline leadership to <Mark>your plant</Mark>
    </>
  ),
  text,
  action = "Talk to Steven",
  bg = "bg-fog",
  shader = true,
}: {
  kicker?: string;
  title?: ReactNode;
  text?: string;
  action?: string;
  /** colour behind the card, to match the section above */
  bg?: string;
  /** false on pages that carry no WebGL: the light becomes drifting CSS gradients */
  shader?: boolean;
} = {}) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          "[data-cta-card]",
          { scale: 0.86, borderRadius: "120px", rotate: -2 },
          {
            scale: 1,
            borderRadius: "40px",
            rotate: 0,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 25%", scrub: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className={`${bg} px-3 pb-3 sm:px-6 sm:pb-6`} aria-labelledby="cta-title">
      <div data-cta-card className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[40px] bg-navy text-white">
        {shader ? <GlowCanvas palette="navy" /> : <Sheen />}
        <div className="relative grid gap-10 px-6 py-16 sm:px-12 sm:py-24 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <div>
            <p data-fade className="eyebrow mb-6 text-white/70">
              <span className="pulse-dot" /> {kicker}
            </p>
            <h2 id="cta-title" data-split className="display text-[clamp(2.8rem,7.4vw,7.2rem)]">
              {title}
            </h2>
            {text && (
              <p data-fade className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
                {text}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-6 lg:items-end">
            <div data-fade className="flex flex-wrap gap-3">
              <Button href="/contact">
                {action}
              </Button>
              <Button href={contact.phoneHref} tone="ghost">
                {contact.phone}
              </Button>
            </div>
            <a
              data-fade
              href={`mailto:${contact.email}`}
              className="text-sm font-semibold underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-gold"
            >
              <EmailText email={contact.email} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ footer */

export function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from("[data-word] span", {
          yPercent: 100,
          stagger: 0.05,
          ease: "expo.out",
          duration: 1.4,
          scrollTrigger: { trigger: "[data-word]", start: "top 98%", once: true },
        });
        // the photo drifts a little slower than the page as the footer comes up
        gsap.fromTo(
          "[data-footer-photo]",
          { yPercent: -8 },
          { yPercent: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="relative isolate overflow-hidden bg-ink px-5 pt-20 sm:px-8">
      {/* Lyric, the company's namesake, at the lake: toned into the navy, clearest
          behind her name at the bottom. Decorative, so hidden from screen readers. */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div data-footer-photo className="absolute inset-x-0 top-[4%] -bottom-[6%] [mask-image:linear-gradient(to_bottom,transparent,black_30%)] lg:top-[14%]">
          <Image
            src="/images/footer/lyric-at-the-lake.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[50%_0%] opacity-45 mix-blend-luminosity"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(17_58_122)_0%,rgb(17_58_122/0.92)_30%,rgb(17_58_122/0.6)_62%,rgb(17_58_122/0.35)_100%)]" />
      </div>
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-12 md:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="md:col-span-3 lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              Leadership at the point of execution. On-site training for the people who run the work in
              manufacturing plants.
            </p>
          </div>
          {footerColumns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-sm font-semibold text-white/50">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="group inline-flex items-center gap-1.5 text-[0.95rem] text-white/85 hover:text-white">
                      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                        {link.label}
                      </span>
                      <Arrow className="size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <p className="text-sm font-semibold text-white/50">Contact</p>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">
              <li>
                <a href={contact.phoneHref} className="text-white/85 hover:text-white">
                  {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="text-white/85 hover:text-white">
                  <EmailText email={contact.email} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-xs text-white/75">
          <span>© Lyric Performance Group, Inc.</span>
          {legalLinks.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-white">
              {l.label}
            </Link>
          ))}
        </div>
      </div>

      <p
        data-word
        aria-hidden
        className="mt-6 flex justify-center overflow-hidden font-roman text-[24vw] leading-[0.8] tracking-[-0.02em] text-white/40 select-none"
      >
        {"Lyric".split("").map((c, i) => (
          <span key={i} className="inline-block">
            {c}
          </span>
        ))}
      </p>
    </footer>
  );
}
