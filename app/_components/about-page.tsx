"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { bio, contact, industries, lpg, roles } from "../content";
import { gsap, useGSAP, MQ } from "./gsap";
import { CrossRibbons } from "./cross-ribbons";
import { entranceDelay } from "./page-transition";
import { useReveal } from "./reveal";
import { Cta } from "./sections";
import { Sheen } from "./sheen";
import { ArrowSwap, Button, CircleBadge, Mark, Spark } from "./ui";

/**
 * The About page, in the home page's language (navy, gold pills, wide type,
 * rounded cards, ribbons) with no WebGL: every effect here is GSAP and CSS.
 */
export function AboutPage() {
  return (
    <>
      <Hero />
      <CrossRibbons
        label={`Industries: ${industries.join(", ")}. Roles: ${roles.join(", ")}.`}
        white={industries}
        gold={roles}
      />
      <Profile />
      <Numbers />
      <Service />
      <Development />
      <Cta
        shader={false}
        kicker="Work with Steven"
        title={
          <>
            Turn strategy into action <Mark>on the floor</Mark>
          </>
        }
        text={bio[4]}
      />
    </>
  );
}

/* ------------------------------------------------------------------- hero */

function Hero() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // the portrait rises open from the bottom while the photo settles, then its labels arrive
        const tl = gsap.timeline({ delay: 0.2 + entranceDelay() });
        tl.fromTo(
          "[data-portrait]",
          { clipPath: "inset(100% 0% 0% 0% round 32px)" },
          { clipPath: "inset(0% 0% 0% 0% round 32px)", duration: 1.5, ease: "expo.inOut" },
        )
          .from("[data-portrait] img", { scale: 1.35, duration: 2, ease: "expo.out" }, 0.3)
          .from("[data-hero-chip]", { y: 30, opacity: 0, duration: 0.9, stagger: 0.12, ease: "back.out(1.6)" }, 1.1)
          .from("[data-hero-badge]", { scale: 0, rotate: -120, duration: 1.1, ease: "back.out(1.5)" }, 1.2);

        // on the way down the copy drifts up and the portrait sinks a little slower
        const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-hero-copy]", { yPercent: -10, opacity: 0.4, ease: "none", scrollTrigger: scrub });
        gsap.to("[data-hero-side]", { yPercent: 10, ease: "none", scrollTrigger: scrub });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="about-title" className="relative">
      <div className="relative overflow-hidden rounded-b-[40px] bg-ink">
        <Sheen />
        <div className="relative mx-auto grid max-w-[1320px] gap-14 px-5 pt-36 pb-16 sm:px-8 sm:pt-44 sm:pb-24 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div data-hero-copy>
            <nav aria-label="Breadcrumb" data-fade>
              <ol className="eyebrow rounded-full border border-white/15 bg-white/[0.06] py-1.5 pr-4 pl-1.5 text-white/70 backdrop-blur-sm">
                <li>
                  <Link href="/" className="rounded-full bg-white/10 px-3 py-1 text-white transition-colors hover:bg-gold hover:text-ink">
                    Home
                  </Link>
                </li>
                <li aria-hidden>
                  <Spark className="size-2.5 text-gold" />
                </li>
                <li aria-current="page">About</li>
              </ol>
            </nav>
            <h1 id="about-title" data-split className="display mt-8 text-[clamp(2.9rem,7.4vw,7.2rem)]">
              Plant-floor experience, <Mark>Navy discipline</Mark>
            </h1>
            <p data-fade className="mt-8 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
              Lyric Performance Group is a Wisconsin-based operational leadership and business performance advisory
              firm serving industrial and manufacturing organizations.
            </p>
            <div data-fade className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact">Talk to Steven</Button>
              <Button href={contact.phoneHref} tone="ghost">
                {contact.phone}
              </Button>
            </div>
          </div>

          <div data-hero-side className="relative mx-auto w-full max-w-[460px] lg:mr-0">
            <div data-portrait className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-coal">
              <Image
                src="/images/about/steven.jpg"
                alt="Steven Wieske, Managing Principal of Lyric Performance Group"
                fill
                priority
                sizes="(min-width: 1024px) 460px, 90vw"
                className="object-cover"
              />
            </div>
            <div
              data-hero-chip
              className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3 rounded-[20px] bg-white py-3 pr-3 pl-5 text-ink"
            >
              <span>
                <span className="block font-semibold tracking-tight">Steven Wieske</span>
                <span className="block text-sm text-navy-2">Managing Principal</span>
              </span>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold text-ink">
                <Spark className="size-4 spin-slower" />
              </span>
            </div>
            <span
              data-hero-chip
              className="float-y absolute top-6 -right-3 rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink shadow-[0_14px_40px_-12px_rgb(239_184_63/0.7)] sm:-right-6"
            >
              U.S. Navy veteran
            </span>
            <div data-hero-badge className="absolute -top-12 -left-12 hidden text-white sm:block">
              <CircleBadge
                text="20+ years • Plant floor to boardroom • "
                href="#profile"
                label="Read Steven's story"
                className="bg-ink/70 backdrop-blur-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- profile */

const expertise = [
  { area: "Operations", items: ["Operational turnarounds", "Lean manufacturing"] },
  { area: "Improvement", items: ["Continuous improvement", "Supply chain improvement"] },
  { area: "People", items: ["Workforce development", "Safety culture"] },
  { area: "Direction", items: ["Strategic planning", "Organizational development"] },
];

/** The bio, read paragraph by paragraph: each brightens as it reaches the middle of the screen. */
function Profile() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.utils.toArray<HTMLElement>("[data-read]").forEach((p) => {
          gsap.fromTo(
            p,
            { opacity: 0.25, y: 24 },
            { opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: p, start: "top 88%", end: "top 55%", scrub: true } },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="profile" className="scroll-mt-24 px-5 pt-10 pb-20 sm:px-8 sm:pb-28" aria-labelledby="profile-title">
      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.85fr_1.4fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p data-fade className="eyebrow mb-5 text-white/60">
            <Spark className="size-3 text-gold" /> Managing Principal
          </p>
          <h2 id="profile-title" data-split className="display text-[clamp(2.6rem,5.4vw,4.8rem)]">
            Meet Steven <Mark>Wieske</Mark>
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {expertise.map((group) => (
              <li
                key={group.area}
                data-pop
                className="spot group relative overflow-hidden rounded-[24px] border border-white/10 bg-coal p-5 transition-colors duration-500 hover:border-gold/50"
              >
                <span className="flex items-center justify-between">
                  <span className="text-lg font-semibold tracking-tight">{group.area}</span>
                  <Spark className="size-4 text-gold transition-transform duration-700 group-hover:rotate-180" />
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-white/60">{group.items.join(" and ")}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:pt-16">
          {bio.slice(0, 3).map((p, i) => (
            <p
              key={i}
              data-read
              className={
                i === 0
                  ? "text-[clamp(1.4rem,2.3vw,2rem)] leading-[1.32] font-medium tracking-[-0.015em]"
                  : "mt-7 text-lg leading-relaxed text-white/75"
              }
            >
              {p}
            </p>
          ))}
          <Link
            data-fade
            href="/fractional-executive-services"
            className="group mt-8 inline-flex items-center gap-3 font-semibold text-gold"
          >
            <span className="underline decoration-gold/40 underline-offset-4 transition-colors group-hover:decoration-gold">
              Fractional Executive Services
            </span>
            <span className="grid size-9 place-items-center rounded-full bg-gold text-ink transition-transform duration-500 ease-(--ease-back) group-hover:rotate-45">
              <ArrowSwap className="size-3.5" />
            </span>
          </Link>
          <figure data-pop className="relative mt-12 overflow-hidden rounded-[28px]">
            <div className="relative aspect-[16/10]">
              <Image
                src="/images/about/shift-huddle.jpg"
                alt="A manager leading a shift huddle with his team beside a safety, quality, delivery and cost board"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="absolute bottom-4 left-4 rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink">
              Leading where the work happens
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- numbers */

const numbers = [
  { value: 20, after: "+", label: "Years of executive and operations leadership" },
  { value: industries.length, after: "", label: "Industries, from aviation to flexible packaging" },
  { value: roles.length, after: "", label: "Senior operations roles, up to multi-site" },
  { value: 3, after: "", label: "Navy deployments aboard guided-missile cruisers" },
];

function Numbers() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  return (
    <section ref={root} aria-label="Career in numbers" className="px-3 pb-20 sm:px-6 sm:pb-28">
      <div
        data-pop
        className="spot mx-auto grid max-w-[1240px] grid-cols-2 overflow-hidden rounded-[28px] border border-white/10 bg-coal lg:grid-cols-4"
      >
        {numbers.map((s, i) => (
          <div
            key={s.label}
            className={`relative p-6 sm:p-9 ${i % 2 ? "border-l border-white/10" : ""} ${i > 1 ? "border-t border-white/10 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            <p className="wide flex items-baseline text-[clamp(2.6rem,5vw,4.4rem)] leading-none font-extrabold tracking-[-0.04em]">
              <span data-count={s.value}>{s.value}</span>
              {s.after && <span className="text-gold">{s.after}</span>}
            </p>
            <p className="mt-3 max-w-[24ch] text-sm leading-snug text-white/60">{s.label}</p>
            {i === 0 && <Spark className="twinkle absolute top-5 right-5 size-5 text-gold" />}
          </div>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- service */

function Service() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // the light sheet slides up over the navy with its corners rounding off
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
        // the photo opens from a narrow frame as it comes up the screen
        gsap.fromTo(
          "[data-open]",
          { clipPath: "inset(10% 14% 10% 14% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            ease: "none",
            scrollTrigger: { trigger: "[data-open]", start: "top 95%", end: "center 55%", scrub: true },
          },
        );
        gsap.fromTo(
          "[data-open] img",
          { scale: 1.2 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-open]", start: "top 95%", end: "bottom top", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="light relative" aria-labelledby="service-title">
      <div data-sheet className="origin-top rounded-t-[40px] bg-fog px-5 pt-20 pb-12 text-ink sm:px-8 sm:pt-28">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <h2 id="service-title" data-split className="display text-[clamp(2.6rem,6.2vw,5.8rem)]">
              Service that shaped <Mark dark>how he leads</Mark>
            </h2>
            <p data-fade className="max-w-md text-lg leading-relaxed text-navy-2 lg:justify-self-end">
              {bio[3]}
            </p>
          </div>

          <div className="relative mt-14">
            <div data-open className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-ink/10 sm:aspect-[21/9]">
              <Image
                src="/images/navy-chief.jpg"
                alt="A U.S. Navy senior chief in dress whites standing at parade rest beside his ship"
                fill
                sizes="100vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
            <div className="absolute bottom-4 left-4 flex flex-wrap gap-2 sm:bottom-6 sm:left-6">
              <span className="rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink">Three deployments</span>
              <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-ink">Guided-missile cruisers</span>
            </div>
            <div className="absolute -top-14 right-6 hidden sm:block">
              <CircleBadge
                text="From the deck • to the plant floor • "
                href="/frontline-360"
                label="See Frontline 360"
                className="bg-ink text-white"
              />
            </div>
          </div>

          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {["Operational discipline", "Accountability", "Servant leadership"].map((value) => (
              <li
                key={value}
                data-pop
                className="flex items-center gap-3 rounded-[22px] border border-ink/8 bg-white px-5 py-4 text-lg font-semibold tracking-tight"
              >
                <Spark className="size-4 shrink-0 text-gold" />
                {value}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------- business development */

function Development() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section ref={root} className="light bg-fog px-5 pt-16 pb-24 text-ink sm:px-8 sm:pb-28" aria-labelledby="bd-title">
      <div className="mx-auto max-w-[1240px] border-t border-ink/10 pt-16">
        <p data-fade className="eyebrow mb-6 text-navy-2">
          <Spark className="size-3 text-gold" /> Business development
        </p>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h2 id="bd-title" data-split className="display text-[clamp(2.6rem,6vw,5.6rem)]">
            Leadership potential, turned into <Mark dark>daily execution</Mark>
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-navy-2">
            <p data-fade>
              We build clearer communication, stronger accountability, and habits that support safe, consistent
              performance in the people closest to the work.
            </p>
            <p data-fade>
              Our approach connects frontline leadership, management, performance, and safety awareness in ways that
              fit the real pace of industrial operations.
            </p>
          </div>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-3" style={{ perspective: "1000px" }}>
          {lpg.map((item) => (
            <li
              key={item.name}
              data-pop
              data-tilt
              className="group relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[28px] border border-ink/8 bg-white p-7 transition-colors duration-500 hover:bg-ink hover:text-white"
            >
              <span className="fold bg-cream transition-colors duration-500 group-hover:bg-gold" aria-hidden />
              <span
                aria-hidden
                className="wide text-[clamp(7rem,12vw,10rem)] leading-[0.8] font-extrabold tracking-[-0.06em] text-transparent transition-colors duration-500 [-webkit-text-stroke:2px_var(--color-ink)] group-hover:text-gold group-hover:[-webkit-text-stroke:2px_var(--color-gold)]"
              >
                {item.letter}
              </span>
              <div>
                <h3 className="text-[2rem] leading-none font-semibold tracking-[-0.03em]">{item.name}</h3>
                <p className="mt-3 text-[1.02rem] leading-relaxed text-navy-2 transition-colors duration-500 group-hover:text-white/70">
                  {item.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
