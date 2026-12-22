"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MQ } from "./gsap";
import { entranceDelay } from "./page-transition";
import { useReveal } from "./reveal";
import { Mark, Spark } from "./ui";

/* =====================================================================
   The Deckplate Leader: the three pillars as a staircase, one session per step
   ===================================================================== */

const steps = [
  {
    pillar: "Lead yourself",
    text: "Move from doing the work to leading it. Earn trust by keeping your word, and write down how you will lead.",
    tone: "bg-coal text-white",
  },
  {
    pillar: "Lead people",
    text: "Give direction people can act on, feedback that’s specific, and have the conversation you’ve been avoiding.",
    tone: "bg-white text-ink",
  },
  {
    pillar: "Lead the mission",
    text: "Run the shift: a ten-minute huddle, a scoreboard of three priorities, and a handoff the next leader confirms.",
    tone: "bg-gold text-ink",
  },
];

export function LeaderStairs() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktopMotion, () => {
        // each step rises out of the floor in turn, and the spark climbs to the top of it
        const tl = gsap.timeline({ scrollTrigger: { trigger: "[data-stairs]", start: "top 85%", end: "bottom 70%", scrub: true } });
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step, i) => {
          tl.fromTo(step, { clipPath: "inset(100% 0% 0% 0% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", ease: "none", duration: 1 }, i * 0.7);
          tl.from(step.querySelectorAll("[data-step-copy]"), { y: 40, opacity: 0, stagger: 0.1, ease: "none", duration: 0.6 }, i * 0.7 + 0.4);
          tl.from(step.querySelector("[data-step-spark]"), { scale: 0, rotate: -180, ease: "none", duration: 0.4 }, i * 0.7 + 0.7);
        });
      });
      mm.add(MQ.mobileMotion, () => {
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
          gsap.from(step, { y: 60, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: step, start: "top 90%", once: true } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-3 pb-24 sm:px-6 sm:pb-32" aria-labelledby="stairs-title">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-14 grid gap-6 px-2 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 id="stairs-title" data-split className="display text-[clamp(2.6rem,6vw,5.6rem)]">
            Team lead training, one step <Mark>then the next</Mark>
          </h2>
          <p data-fade className="max-w-md text-lg leading-relaxed text-white/70">
            Supervisor and team lead training built on how Navy NCOs lead: themselves first, then their people, then the mission. One pillar per session,
            each resting on the one before.
          </p>
        </div>

        <ol data-stairs className="grid gap-4 lg:grid-cols-3 lg:items-end">
          {steps.map((s, i) => (
            <li
              key={s.pillar}
              data-step
              className={`relative flex flex-col justify-between overflow-hidden rounded-[28px] p-7 sm:p-9 ${s.tone} ${
                ["lg:h-[360px]", "lg:h-[460px]", "lg:h-[560px]"][i]
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <span data-step-copy className="text-sm font-semibold opacity-70">
                  Session {String(i + 1).padStart(2, "0")}
                </span>
                <span data-step-spark className="grid size-11 place-items-center rounded-full bg-current/10">
                  <Spark className={`size-5 ${i === 2 ? "spin-slow" : ""} ${i === 0 ? "text-gold" : ""}`} />
                </span>
              </div>
              <div className="mt-16 lg:mt-0">
                <p data-step-copy className="wide text-[clamp(2rem,3.4vw,3.1rem)] leading-[0.95] font-extrabold tracking-[-0.035em]">
                  {s.pillar}
                </p>
                <p data-step-copy className="mt-4 max-w-[34ch] leading-relaxed opacity-75">
                  {s.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* =====================================================================
   The Deckplate Manager: the Bench Map, filling in as it scrolls by
   ===================================================================== */

const pillars = [
  { name: "Lead the Operation", q: "What do I own, and how will I know it’s on track?" },
  { name: "Lead Through Others", q: "How do I get results I don’t personally produce?" },
  { name: "Lead Business Results", q: "What does this decision cost, risk and earn?" },
  { name: "Build the Bench", q: "Who steps in when I, or my leads, are gone?" },
];

// an illustration of the worksheet, not client data
const bench = [
  { routine: "Shift start-up", owner: "Lead, line 1", rating: 3 },
  { routine: "Weekly area review", owner: "Manager", rating: 2 },
  { routine: "Line changeover", owner: "Lead, line 2", rating: 1 },
  { routine: "Overtime scheduling", owner: "Manager", rating: 0 },
  { routine: "Training new hires", owner: "Lead, line 3", rating: 2 },
];

export function BenchMap() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: "[data-bench]", start: "top 75%", end: "bottom 55%", scrub: true } });
        gsap.utils.toArray<HTMLElement>("[data-bench-row]").forEach((row, r) => {
          const on = row.querySelectorAll("[data-dot-on]");
          tl.fromTo(on, { scale: 0 }, { scale: 1, stagger: 0.18, duration: 0.25, ease: "none" }, r * 0.35);
          tl.fromTo(row.querySelector("[data-bench-tag]"), { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.25, ease: "none" }, r * 0.35 + 0.4);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-3 pb-24 sm:px-6 sm:pb-32" aria-labelledby="bench-title">
      <div className="mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
        <div className="px-2">
          <p data-fade className="eyebrow mb-5 text-white/60">
            <Spark className="size-3 text-gold" /> The program’s signature
          </p>
          <h2 id="bench-title" data-split className="display text-[clamp(2.6rem,6vw,5.6rem)]">
            Build the bench: <Mark>succession</Mark> planning on the plant floor
          </h2>
          <p data-fade className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
            Every petty officer trains their relief. Build the Bench is succession planning for the plant floor: every
            session from one to five carries a Build the Bench module, and the Bench Map shows which routines still depend on one person.
          </p>
          <p data-fade className="wide mt-8 max-w-md text-[clamp(1.4rem,2.2vw,1.9rem)] leading-[1.1] font-extrabold tracking-[-0.025em] text-gold">
            “A manager who can’t be replaced can’t be promoted.”
          </p>
        </div>

        <div data-bench data-pop className="relative rounded-[32px] bg-white p-6 text-ink sm:p-9">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="wide text-2xl font-extrabold tracking-[-0.03em]">Bench Map</p>
            <p className="text-sm text-navy-2">An example, rated 0 to 3</p>
          </div>
          <table className="mt-6 w-full border-collapse text-left">
            <thead>
              <tr className="text-xs font-semibold text-navy-2">
                <th className="pb-3 font-semibold">Routine</th>
                <th className="pb-3 font-semibold">Best backup</th>
                <th className="pb-3 text-right font-semibold">Covered?</th>
              </tr>
            </thead>
            <tbody>
              {bench.map((b) => (
                <tr key={b.routine} data-bench-row className="border-t border-ink/10">
                  <td className="py-3.5 pr-3">
                    <span className="block font-semibold tracking-tight">{b.routine}</span>
                    <span className="block text-sm text-navy-2">{b.owner}</span>
                  </td>
                  <td className="py-3.5">
                    <span className="flex gap-1.5" role="img" aria-label={`Backup rated ${b.rating} of 3`}>
                      {[1, 2, 3].map((k) => (
                        <span key={k} className="relative size-4 rounded-full bg-ink/10 sm:size-5">
                          {k <= b.rating && <span data-dot-on className="absolute inset-0 rounded-full bg-gold" />}
                        </span>
                      ))}
                    </span>
                  </td>
                  <td className="py-3.5 text-right">
                    <span
                      data-bench-tag
                      className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                        b.rating >= 2 ? "bg-ink text-white" : "border border-ink/25 text-ink"
                      }`}
                    >
                      {b.rating >= 2 ? "Covered" : "Gap"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-6 border-t border-dashed border-ink/20 pt-5 text-sm leading-relaxed text-navy-2">
            0 means no one else can do it; 3 means someone can do it fully and could teach it. A critical routine is
            covered when someone other than its owner is rated 2 or higher.
          </p>
        </div>
      </div>

      <ul className="mx-auto mt-20 grid max-w-[1240px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => (
          <li
            key={p.name}
            data-pop
            className={`spot rounded-[26px] border p-6 ${i === 3 ? "border-gold bg-gold text-ink" : "border-white/10 bg-coal"}`}
          >
            <span className="text-sm font-semibold opacity-60">Pillar {i + 1}</span>
            <p className="wide mt-3 text-xl leading-tight font-extrabold tracking-[-0.02em]">{p.name}</p>
            <p className={`mt-3 leading-relaxed ${i === 3 ? "text-ink/75" : "text-white/65"}`}>{p.q}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* =====================================================================
   Deckplate Safety: the cadence, information up and decisions down
   ===================================================================== */

const levels = [
  { who: "Executives", meeting: "Weekly leadership review", does: "Ask the questions that bring bad news forward, then make and explain decisions." },
  { who: "Managers", meeting: "Daily review", does: "Connect shifts and areas, filter for decisions, carry concerns up and answers back." },
  { who: "Leads and supervisors", meeting: "Shift huddle and shift handoff", does: "Run the safety part of every huddle and shift handoff, and close the loop with the crew." },
  { who: "On the floor", meeting: "Pre-Work Brief and debrief", does: "Out-of-the-ordinary work always gets a pre-job briefing. Concerns get raised, and answered." },
];

const safetyPillars = [
  { name: "Own It", q: "What do I own, what do I decide, and what do I send up?" },
  { name: "Communicate It", q: "How does a concern on the floor reach the person who can act, and how does the answer get back?" },
  { name: "Sustain It", q: "When do we talk about safety, at what level, and what happens after we do?" },
];

export function SafetyCadence() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from("[data-level]", {
          x: (i) => (i % 2 ? 60 : -60),
          opacity: 0,
          stagger: 0.12,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-cadence]", start: "top 75%", once: true },
        });
        // concerns travel up the left rail, decisions come down the right, while the diagram is on screen
        const up = gsap.fromTo("[data-up]", { top: "100%" }, { top: "0%", duration: 4, ease: "none", stagger: { each: 1, repeat: -1 }, paused: true });
        const down = gsap.fromTo("[data-down]", { top: "0%" }, { top: "100%", duration: 4, ease: "none", stagger: { each: 1, repeat: -1 }, paused: true });
        ScrollTrigger.create({
          trigger: "[data-cadence]",
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            up.paused(!self.isActive);
            down.paused(!self.isActive);
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-3 pb-24 sm:px-6 sm:pb-32" aria-labelledby="cadence-title">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-14 grid gap-6 px-2 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h2 id="cadence-title" data-split className="display text-[clamp(2.6rem,6vw,5.6rem)]">
            Safety communication: concerns up, <Mark>decisions down</Mark>
          </h2>
          <p data-fade className="max-w-md text-lg leading-relaxed text-white/70">
            On a Navy ship, no evolution happens without a brief. The Safety Cadence gives every level of the site its
            own safety conversation, and a clear path between them.
          </p>
        </div>

        <div data-cadence className="relative grid grid-cols-[28px_1fr_28px] gap-3 sm:grid-cols-[44px_1fr_44px] sm:gap-5">
          {/* up rail */}
          <div className="relative flex flex-col items-center" aria-hidden>
            <span className="absolute inset-y-6 w-px bg-gold/30" />
            <span className="relative grid size-7 place-items-center rounded-full bg-gold text-ink sm:size-9">
              <svg viewBox="0 0 12 12" className="size-3"><path d="M6 10V2M2.5 5.5 6 2l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
            <span className="relative my-2 w-full flex-1">
              {[0, 1, 2, 3].map((k) => (
                <span key={k} data-up className="absolute left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_14px_rgb(239_184_63)]" />
              ))}
            </span>
            <span className="relative mb-1 [writing-mode:vertical-rl] rotate-180 text-xs font-semibold text-gold">
              Report Up Brief
            </span>
          </div>

          <ol className="grid gap-3">
            {levels.map((l, i) => (
              <li
                key={l.who}
                data-level
                className={`spot grid gap-3 rounded-[24px] border p-5 sm:grid-cols-[0.8fr_0.9fr_1.4fr] sm:items-center sm:gap-6 sm:p-7 ${
                  i === 3 ? "border-gold bg-gold text-ink" : "border-white/10 bg-coal"
                }`}
              >
                <p className="wide text-lg leading-tight font-extrabold tracking-[-0.02em] sm:text-xl">{l.who}</p>
                <p className={`text-sm font-semibold ${i === 3 ? "" : "text-gold"}`}>{l.meeting}</p>
                <p className={`leading-relaxed ${i === 3 ? "text-ink/75" : "text-white/65"}`}>{l.does}</p>
              </li>
            ))}
          </ol>

          {/* down rail */}
          <div className="relative flex flex-col items-center" aria-hidden>
            <span className="absolute inset-y-6 w-px bg-white/25" />
            <span className="relative mt-1 [writing-mode:vertical-rl] text-xs font-semibold text-white/70">
              Intent Down Brief
            </span>
            <span className="relative my-2 w-full flex-1">
              {[0, 1, 2, 3].map((k) => (
                <span key={k} data-down className="absolute left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_14px_rgb(255_255_255/0.8)]" />
              ))}
            </span>
            <span className="relative grid size-7 place-items-center rounded-full bg-white text-ink sm:size-9">
              <svg viewBox="0 0 12 12" className="size-3"><path d="M6 2v8M2.5 6.5 6 10l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
        </div>
        <p data-fade className="mt-6 px-2 text-center text-sm text-white/55">
          Every concern has an owner, a date and a reply. Nothing is closed until the person who raised it hears back.
        </p>

        <ul className="mt-20 grid gap-4 md:grid-cols-3">
          {safetyPillars.map((p, i) => (
            <li key={p.name} data-pop className="spot rounded-[26px] border border-white/10 bg-coal p-7">
              <span className="text-sm font-semibold text-white/50">Session {i + 1}</span>
              <p className="wide mt-3 text-[clamp(1.8rem,2.6vw,2.4rem)] leading-none font-extrabold tracking-[-0.03em]">
                {p.name}
              </p>
              <p className="mt-4 leading-relaxed text-white/65">“{p.q}”</p>
            </li>
          ))}
        </ul>

        <aside
          data-fade
          aria-label="About this program"
          className="mt-10 flex gap-4 rounded-[24px] border border-white/15 p-6 text-sm leading-relaxed text-white/70 sm:p-7"
        >
          <Spark className="mt-0.5 size-4 shrink-0 text-gold" />
          <p>
            Deckplate Safety is a leadership development program. It strengthens how leaders communicate, follow up and
            hold each other accountable on safety. It does not provide regulatory, compliance or technical safety
            guidance, which remains the responsibility of each organization and its safety professionals.
          </p>
        </aside>
      </div>
    </section>
  );
}

/* =====================================================================
   Deckplate Data: signal or noise, and the three tiers
   ===================================================================== */

// one measure, shift by shift: the dips are noise, one point is a signal
const runs = [52, 47, 55, 44, 58, 50, 46, 53, 49, 57, 43, 51, 48, 54, 80, 50, 45, 56, 49, 52];
const W = 640;
const H = 240;
const y = (v: number) => H - ((v - 20) / 75) * H;
const x = (i: number) => 20 + (i * (W - 40)) / (runs.length - 1);
const path = runs.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
const signal = runs.indexOf(80);

function RunChart({ small = false }: { small?: boolean }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block w-full overflow-visible" aria-hidden>
      <line x1="0" x2={W} y1={y(72)} y2={y(72)} className="stroke-current opacity-30" strokeDasharray="6 6" />
      <line x1="0" x2={W} y1={y(50)} y2={y(50)} className="stroke-current opacity-50" />
      <line x1="0" x2={W} y1={y(28)} y2={y(28)} className="stroke-current opacity-30" strokeDasharray="6 6" />
      <path data-run-path d={path} fill="none" className="stroke-current" strokeWidth={small ? 4 : 2.5} strokeLinejoin="round" />
      {runs.map((v, i) => (
        <circle
          key={i}
          data-run-dot={i === signal ? "signal" : ""}
          cx={x(i)}
          cy={y(v)}
          r={i === signal ? (small ? 11 : 8) : small ? 6 : 4.5}
          className={i === signal ? "fill-gold" : "fill-current"}
        />
      ))}
    </svg>
  );
}

/** Laid over the hero photo: a board card whose run chart draws in as the page arrives. */
export function RunChartCard() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const p = root.current!.querySelector<SVGPathElement>("[data-run-path]")!;
        const len = p.getTotalLength();
        const tl = gsap.timeline({ delay: 1.2 + entranceDelay() });
        tl.from(root.current, { y: 30, opacity: 0, duration: 0.9, ease: "back.out(1.6)" })
          .fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" }, 0.3)
          .from("circle", { scale: 0, transformOrigin: "center", stagger: 0.05, duration: 0.4, ease: "back.out(2)" }, 0.4);
      });
    },
    { scope: root },
  );
  return (
    <div
      ref={root}
      className="absolute bottom-24 -left-4 w-[62%] rounded-[20px] bg-white p-4 text-ink shadow-[0_30px_60px_-25px_rgb(0_0_0/0.5)] sm:-left-10"
    >
      <p className="mb-2 flex items-center justify-between text-xs font-semibold text-navy-2">
        Output per shift
        <span className="rounded-full bg-gold px-2 py-0.5 text-[0.65rem] font-bold text-ink">Signal</span>
      </p>
      <RunChart small />
    </div>
  );
}

const problems = [
  "Leads react to every bad hour and miss the trend.",
  "Boards are almost all lagging results.",
  "Tiered meetings report numbers and produce no action.",
  "Numbers get fudged because a bad number brings blame.",
  "Managers don’t coach leads from the board.",
  "Good leading behavior goes unrecognized.",
];

const tiers = [
  {
    name: "Core",
    title: "Leading with Data",
    fit: "Any plant, one main flow, or a small shop.",
    items: ["About an hour of pre-work", "Four sessions and three field assignments", "A Leadership Partner from another team", "Day 30 follow-up"],
  },
  {
    name: "Plus",
    title: "Core and Lead the Flow",
    fit: "Cells that feed other cells, multi-level bills of materials, several shifts.",
    items: ["A fifth session on the flow between cells", "Partners paired across a handoff", "A signed Handoff Agreement per pair", "Day 30 and Day 60 follow-ups, and a coaching call"],
  },
  {
    name: "Premium",
    title: "Plus, on your floor",
    fit: "Plants that want measured results and coaching where the habits form.",
    items: ["A half-day diagnostic visit before Session 1", "Three board coaching visits between sessions", "A written Day 60 results report", "A Day 90 review with the sponsor"],
  },
];

export function PerformanceSignature() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const chart = root.current!.querySelector("[data-big-chart]")!;
        const p = chart.querySelector<SVGPathElement>("[data-run-path]")!;
        const len = p.getTotalLength();
        const scrub = { trigger: chart, start: "top 80%", end: "bottom 45%", scrub: true };
        const tl = gsap.timeline({ scrollTrigger: scrub });
        tl.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, ease: "none", duration: 1 });
        chart.querySelectorAll("circle").forEach((c, i, all) => {
          tl.from(c, { scale: 0, transformOrigin: "center", duration: 0.05, ease: "none" }, (i / all.length) * 0.95);
        });
        tl.from("[data-signal-label]", { opacity: 0, y: 12, duration: 0.1, ease: "none" }, 0.75);

        // tiers: each bar stacks the layers of the tiers below it
        gsap.from("[data-tier-layer]", {
          scaleX: 0,
          transformOrigin: "left center",
          stagger: 0.12,
          duration: 0.9,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-tiers]", start: "top 75%", once: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="px-3 pb-24 sm:px-6 sm:pb-32" aria-labelledby="signal-title">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16">
          <div className="px-2">
            <h2 id="signal-title" data-split className="display text-[clamp(2.6rem,6vw,5.6rem)]">
              Production metrics: signal or <Mark>noise?</Mark>
            </h2>
            <p data-fade className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
              Almost nobody teaches a lead to stand at an SQDC board and lead from it. The plant usually has the
              production metrics; what’s missing is the leadership around them.
            </p>
            <ul className="mt-8 grid gap-2.5">
              {problems.map((p) => (
                <li key={p} data-fade className="flex gap-3 leading-snug text-white/80">
                  <Spark className="mt-1 size-3 shrink-0 text-gold" />
                  {p}
                </li>
              ))}
            </ul>
            <p data-fade className="wide mt-8 text-[clamp(1.3rem,2vw,1.7rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-gold">
              None of these is a measurement problem. Each is a leadership problem.
            </p>
          </div>

          <div data-big-chart data-pop className="relative rounded-[32px] border border-white/10 bg-coal p-6 sm:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <p className="wide text-xl font-extrabold tracking-[-0.02em]">One measure, every shift</p>
              <p className="text-sm text-white/55">Run chart</p>
            </div>
            <div className="mt-8 text-white/80">
              <RunChart />
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/60">
              <span className="flex items-center gap-2">
                <span className="h-px w-6 bg-white/60" /> The usual
              </span>
              <span className="flex items-center gap-2">
                <span className="h-px w-6 border-t border-dashed border-white/50" /> The normal range
              </span>
              <span data-signal-label className="flex items-center gap-2 font-semibold text-gold">
                <span className="size-2.5 rounded-full bg-gold" /> React to this one
              </span>
            </div>
          </div>
        </div>

        <div className="mt-28 sm:mt-36">
          <div className="mb-12 grid gap-6 px-2 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <h2 data-split className="display text-[clamp(2.4rem,5.4vw,5rem)]">
              Three tiers, <Mark>one core</Mark>
            </h2>
            <p data-fade className="max-w-md text-lg leading-relaxed text-white/70">
              Same audience in every tier: a manager or supervisor with their leads. Each tier includes everything in
              the one before it.
            </p>
          </div>
          <ol data-tiers className="grid gap-4 lg:grid-cols-3">
            {tiers.map((t, i) => (
              <li
                key={t.name}
                data-pop
                className={`spot flex flex-col rounded-[28px] border p-7 sm:p-8 ${
                  i === 2 ? "border-gold bg-gold text-ink" : "border-white/10 bg-coal"
                }`}
              >
                <div className="flex gap-1.5" aria-hidden>
                  {tiers.slice(0, i + 1).map((l, k) => (
                    <span
                      key={l.name}
                      data-tier-layer
                      className={`h-2.5 flex-1 rounded-full ${
                        k === 0 ? (i === 2 ? "bg-ink" : "bg-white") : k === 1 ? (i === 2 ? "bg-ink/50" : "bg-gold") : "bg-white"
                      }`}
                    />
                  ))}
                  {tiers.slice(i + 1).map((l) => (
                    <span key={l.name} className="h-2.5 flex-1 rounded-full border border-current/20" />
                  ))}
                </div>
                <p className="mt-8 leading-none font-extrabold tracking-[-0.035em]">
                  <span className={`block text-sm font-semibold tracking-normal ${i === 2 ? "text-ink/70" : "text-white/60"}`}>
                    Deckplate Data
                  </span>
                  <span className="wide mt-2 block text-[clamp(2rem,3vw,2.8rem)]">{t.name}</span>
                </p>
                <p className={`mt-2 font-semibold ${i === 2 ? "" : "text-gold"}`}>{t.title}</p>
                <p className={`mt-4 leading-relaxed ${i === 2 ? "text-ink/75" : "text-white/65"}`}>{t.fit}</p>
                <ul className={`mt-6 grid gap-2.5 border-t pt-6 ${i === 2 ? "border-ink/15" : "border-white/10"}`}>
                  {t.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-[0.95rem] leading-snug">
                      <Spark className={`mt-1 size-3 shrink-0 ${i === 2 ? "" : "text-gold"}`} />
                      {it}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
