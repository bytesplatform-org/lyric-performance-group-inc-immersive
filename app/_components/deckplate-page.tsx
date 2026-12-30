"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { contact, foundations, serviceArea } from "../content";
import { CrossRibbons } from "./cross-ribbons";
import { Photo } from "./photo";
import { gsap, ScrollTrigger, useGSAP, MQ } from "./gsap";
import { PageHero } from "./page-hero";
import { useReveal } from "./reveal";
import { Cta } from "./sections";
import { ArrowSwap, Button, CircleBadge, Mark, Spark } from "./ui";

export function DeckplatePage() {
  return (
    <>
      <PageHero
        crumb="The Deckplate System"
        title={
          <>
            The Deckplate System: A <Mark>Leadership</Mark> Development Program for Manufacturers
          </>
        }
        tagline="Lead where work happens"
        intro="The Deckplate is the most important place in manufacturing: the floor where the work actually happens. The Deckplate System is a practical leadership development program for leading there. Four connected programs, one system built for manufacturing and industrial teams."
        actions={
          <>
            <Button href="/contact">Talk to Steven</Button>
            <Button href="#foundations" tone="ghost">
              See the four programs
            </Button>
            <Button href={contact.phoneHref} tone="ghost">
              {contact.phone}
            </Button>
          </>
        }
        aside={
          <div className="relative mx-auto max-w-[480px] lg:mr-0">
            <Photo
              onLoad
              src="/images/deckplate-system/board.jpg"
              alt="A Lyric Performance Group leader walking a crew through the safety, quality, delivery and cost board"
              sizes="(min-width: 1024px) 480px, 90vw"
              className="aspect-square rounded-[32px]"
            />
            <span className="float-y absolute bottom-6 -left-3 rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink shadow-[0_14px_40px_-12px_rgb(239_184_63/0.7)] sm:-left-6">
              Four programs, one system
            </span>
            <div className="absolute -top-12 -right-10 hidden text-white sm:block">
              <CircleBadge
                text="Leader • Manager • Safety • Performance • "
                href="#foundations"
                label="See the four programs"
                className="spin-slow-host bg-ink/70 backdrop-blur-md"
              />
            </div>
          </div>
        }
      />
      <CrossRibbons
        label="The Deckplate Leader, The Deckplate Manager, Deckplate Safety, Deckplate Data"
        white={foundations.map((f) => f.focus)}
        gold={foundations.map((f) => f.name)}
      />
      <Foundations />
      <Why />
      <Cta
        kicker="The Deckplate System"
        title={
          <>
            Ready to build stronger leadership at the point of <Mark>execution?</Mark>
          </>
        }
        text="Talk with Steven about putting The Deckplate System to work across your leaders, managers, safety, and performance."
        action="Talk to Steven"
        shader={false}
      />
    </>
  );
}

/* ------------------------------------------------------------- the wheel */

const R = 150; // ring radius in the 400 × 400 drawing
const GAP = 5; // degrees of space between quarters

function arc(from: number, to: number, r = R) {
  const p = (deg: number) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return `${(200 + r * Math.cos(a)).toFixed(2)} ${(200 + r * Math.sin(a)).toFixed(2)}`;
  };
  return `M ${p(from)} A ${r} ${r} 0 0 1 ${p(to)}`;
}

/**
 * Four quarters of one ring, one per program. The active quarter lights up
 * and the ring turns it to the top; the labels ride along but stay upright.
 */
function Wheel({ active }: { active: number }) {
  const ring = useRef<SVGGElement>(null);
  const labels = useRef<(SVGTextElement | null)[]>([]);
  const turn = useRef({ deg: 0, target: 0 });

  const place = () => {
    const t = turn.current.deg;
    ring.current?.setAttribute("transform", `rotate(${t} 200 200)`);
    labels.current.forEach((el, i) => {
      if (!el) return;
      const a = ((i * 90 + 45 + t - 90) * Math.PI) / 180;
      el.setAttribute("x", (200 + R * Math.cos(a)).toFixed(2));
      el.setAttribute("y", (200 + R * Math.sin(a) + 5).toFixed(2));
    });
  };

  useGSAP(
    () => {
      // bring the centre of the active quarter (45° into it) to twelve o'clock, the short way round
      const goal = -(active * 90 + 45);
      let delta = (goal - turn.current.target) % 360;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      turn.current.target += delta;
      const reduce = window.matchMedia(MQ.reduce).matches;
      gsap.to(turn.current, {
        deg: turn.current.target,
        duration: reduce ? 0 : 1.1,
        ease: "expo.out",
        overwrite: true,
        onUpdate: place,
        onComplete: place,
      });
    },
    { dependencies: [active] },
  );

  return (
    <svg viewBox="0 0 400 400" className="w-full" role="img" aria-label={`The Deckplate System: ${foundations.map((f) => f.name).join(", ")}`}>
      <circle cx="200" cy="200" r="190" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeDasharray="2 7" />
      <g ref={ring}>
        {foundations.map((f, i) => (
          <path
            key={f.name}
            d={arc(i * 90 + GAP / 2, (i + 1) * 90 - GAP / 2)}
            fill="none"
            strokeWidth="64"
            className={`transition-[stroke] duration-500 ${i === active ? "stroke-gold" : "stroke-white/10"}`}
          />
        ))}
      </g>
      {foundations.map((f, i) => (
        <text
          key={f.name}
          ref={(el) => {
            labels.current[i] = el;
          }}
          textAnchor="middle"
          className={`text-[15px] font-bold transition-[fill] duration-500 ${i === active ? "fill-ink" : "fill-white/70"}`}
        >
          {f.name.replace(/^(The )?Deckplate /, "")}
        </text>
      ))}
      <circle cx="200" cy="200" r="104" className="fill-ink" />
      <text x="200" y="206" textAnchor="middle" className="wide fill-white text-[28px] font-extrabold tracking-[-0.04em]">
        Deckplate
      </text>
      <text x="200" y="240" textAnchor="middle" className="fill-gold text-[13px] font-semibold">
        The system
      </text>
    </svg>
  );
}

/* ----------------------------------------------------------- foundations */

function Foundations() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useReveal(root);

  // as each program crosses the middle of the screen, the wheel turns to it
  useGSAP(
    () => {
      const triggers = gsap.utils.toArray<HTMLElement>("[data-foundation]").map((el, i) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        }),
      );
      return () => triggers.forEach((t) => t.kill());
    },
    { scope: root },
  );

  return (
    <section ref={root} id="foundations" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="foundations-title">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 id="foundations-title" data-split className="display text-[clamp(2.6rem,6vw,5.6rem)]">
            One system. <Mark>Four foundations.</Mark>
          </h2>
          <p data-fade className="max-w-md text-lg leading-relaxed text-white/70 lg:justify-self-end">
            The Deckplate System is Lyric Performance Group’s supervisor and manager development program for the people who
            lead work at the point of execution. Four connected programs build the skills your supervisors, managers and teams use on the
            floor every shift.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div data-pop className="relative mx-auto max-w-[440px]">
              <Wheel active={active} />
              <Spark className="twinkle absolute top-2 right-4 size-6 text-gold" />
            </div>
          </div>

          <ul className="flex flex-col gap-4">
            {foundations.map((f, i) => (
              <li key={f.name} data-foundation data-fade>
                <Link
                  href={f.href}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group grid gap-5 rounded-[28px] border p-4 transition-colors duration-500 sm:grid-cols-[180px_1fr] sm:p-5 ${
                    i === active ? "border-gold/60 bg-coal" : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-[20px] bg-coal sm:aspect-auto sm:h-full sm:min-h-[150px]">
                    <Image
                      src={f.image}
                      alt={f.alt}
                      fill
                      sizes="(min-width: 640px) 180px, 90vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-110"
                    />
                  </span>
                  <span className="flex flex-col justify-between gap-5 py-1 sm:pr-2">
                    <span>
                      <span className="flex items-start justify-between gap-4">
                        <span className="text-[1.75rem] leading-tight font-semibold tracking-[-0.03em]">{f.name}</span>
                        <span
                          className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-500 ${
                            i === active ? "bg-gold text-ink" : "bg-white/10 text-white"
                          }`}
                        >
                          <ArrowSwap className="size-4" />
                        </span>
                      </span>
                      <span className="mt-1 block text-sm text-white/60">{f.format}</span>
                      <span className="mt-2 block text-sm font-semibold text-gold">{f.focus}</span>
                    </span>
                    <span className="text-[1rem] leading-relaxed text-white/70">{f.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------- why */

function Why() {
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
        // each line slides in from the side it points to
        gsap.utils.toArray<HTMLElement>("[data-line]").forEach((row, i) => {
          gsap.from(row, {
            xPercent: i % 2 ? 6 : -6,
            opacity: 0,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: { trigger: row, start: "top 92%", once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="light relative" aria-labelledby="why-title">
      <div data-sheet className="origin-top rounded-t-[40px] bg-fog px-5 pt-20 pb-24 text-ink sm:px-8 sm:pt-28">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-center">
            <div>
              <h2 id="why-title" data-split className="display text-[clamp(2.6rem,6vw,5.6rem)]">
                Why The Deckplate System for plant <Mark dark>leadership</Mark> training?
              </h2>
              <p data-fade className="mt-8 max-w-xl text-xl leading-relaxed text-ink">
                Results on the floor depend on the supervisors, leads, and managers running each shift.
              </p>
              <p data-fade className="mt-4 max-w-xl text-lg leading-relaxed text-navy-2">
                The Deckplate System connects four focused programs into one system of plant leadership training, so your
                people build the skills they need for safe, efficient, consistent operations.
              </p>
              <p data-fade className="mt-4 max-w-xl text-lg leading-relaxed text-navy-2">
                Every program is delivered on site at manufacturers across {serviceArea}, in three-hour sessions about a
                week apart. Between sessions, participants put what they learned to work on their own shift, and structured follow-ups
                after the program keep the habits in place.
              </p>
            </div>
            <figure className="relative">
              <Photo
                src="/images/deckplate-system/safety-lead.jpg"
                alt="A deckplate safety lead in a hard hat and high-visibility vest on the plant floor"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[4/5] rounded-[28px] sm:aspect-[4/3] lg:aspect-[4/5]"
              />
              <figcaption className="absolute bottom-4 left-4 rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink">
                Built for manufacturing and industrial teams
              </figcaption>
            </figure>
          </div>

          <ul className="mt-16 border-t border-ink/12">
            {foundations.map((f) => (
              <li key={f.name} data-line className="border-b border-ink/12">
                <Link
                  href={f.href}
                  className="group flex flex-col gap-1 py-6 transition-[padding] duration-500 hover:px-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <span className="wide text-[clamp(1.7rem,3.4vw,3rem)] leading-none font-extrabold tracking-[-0.04em] transition-colors duration-500 group-hover:text-navy-2">
                    {f.name}
                  </span>
                  <span className="flex items-center gap-4 text-lg text-navy-2">
                    {f.focus}
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                      <ArrowSwap className="size-4" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p data-fade className="mt-8 text-lg font-semibold">
            One system. Four programs. Built for manufacturing and industrial teams.
          </p>
          <p data-fade className="mt-3 text-navy-2">
            Also available: experienced operational leadership on a part-time basis.{" "}
            <Link
              href="/fractional-executive-services"
              className="font-semibold text-ink underline decoration-ink/25 underline-offset-4 transition-colors hover:decoration-gold"
            >
              Fractional Executive Services
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
