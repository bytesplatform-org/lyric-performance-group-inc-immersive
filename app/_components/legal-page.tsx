"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { contact } from "../content";
import { legalDocs, type LegalDoc } from "../legal-content";
import { gsap, ScrollTrigger, useGSAP, MQ } from "./gsap";
import { entranceDelay } from "./page-transition";
import { PageHero } from "./page-hero";
import { useReveal } from "./reveal";
import { ArrowSwap, Button, Mark, Spark } from "./ui";

/**
 * A legal page: the hero with a plain-language summary beside it, then the
 * text on a light sheet with a contents list that follows your place.
 * Motion is kept quiet here; this is a page for reading.
 */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <PageHero
        crumb={`${doc.title} ${doc.mark}`}
        title={
          <>
            {doc.title} <Mark>{doc.mark}</Mark>
          </>
        }
        intro={doc.intro}
        aside={<Summary doc={doc} />}
      />
      <Body doc={doc} />
    </>
  );
}

function Summary({ doc }: { doc: LegalDoc }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ delay: 0.5 + entranceDelay() });
        tl.from(root.current, { y: 60, rotate: 3, opacity: 0, duration: 1.2, ease: "expo.out" }).from(
          "[data-short]",
          { x: -16, opacity: 0, stagger: 0.12, duration: 0.7, ease: "expo.out" },
          0.4,
        );
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="group relative mx-auto w-full max-w-[460px] overflow-hidden rounded-[28px] bg-white p-7 text-ink sm:p-9 lg:mr-0">
      <span aria-hidden className="fold bg-gold" />
      <p className="wide text-2xl font-extrabold tracking-[-0.03em]">In short</p>
      <ul className="mt-6 grid gap-4">
        {doc.short.map((s) => (
          <li key={s} data-short className="flex gap-3 leading-snug">
            <Spark className="mt-1 size-3.5 shrink-0 text-gold" />
            {s}
          </li>
        ))}
      </ul>
      <p className="mt-7 border-t border-dashed border-ink/20 pt-5 text-sm text-navy-2">
        Last updated <time className="font-semibold text-ink">{doc.updated}</time>
      </p>
    </div>
  );
}

function Body({ doc }: { doc: LegalDoc }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(doc.sections[0].id);
  useReveal(root);

  useGSAP(
    () => {
      // the contents list marks the section being read
      root.current!.querySelectorAll<HTMLElement>("[data-legal-section]").forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 40%",
          end: "bottom 40%",
          onToggle: (self) => self.isActive && setActive(el.id),
        });
      });
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          "[data-sheet]",
          { borderTopLeftRadius: "120px", borderTopRightRadius: "120px", scaleX: 0.95 },
          {
            borderTopLeftRadius: "40px",
            borderTopRightRadius: "40px",
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 35%", scrub: true },
          },
        );
        gsap.fromTo(
          "[data-progress]",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-legal-text]", start: "top 40%", end: "bottom 60%", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  const others = legalDocs.filter((d) => d.slug !== doc.slug);

  return (
    <section ref={root} className="light relative px-3 pt-10 pb-3 sm:px-6 sm:pb-6" aria-label={`${doc.title} ${doc.mark}`}>
      <div data-sheet className="origin-top rounded-[40px] bg-fog px-5 pt-16 pb-16 text-ink sm:px-10 sm:pt-24 sm:pb-24">
        <div className="mx-auto grid max-w-[1160px] gap-12 lg:grid-cols-[260px_1fr] lg:gap-20">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-28">
              <p className="text-sm font-semibold text-navy-2">On this page</p>
              <div className="relative mt-5 pl-5">
                <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-ink/15" />
                <span aria-hidden data-progress className="absolute inset-y-0 left-0 w-[2px] origin-top bg-gold" />
                <ol className="grid gap-1">
                  {doc.sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        aria-current={active === s.id ? "true" : undefined}
                        className={`block rounded-full py-1.5 text-[0.95rem] transition-colors duration-300 ${
                          active === s.id ? "font-semibold text-ink" : "text-navy-2 hover:text-ink"
                        }`}
                      >
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </nav>

          <div data-legal-text className="max-w-[68ch]">
            {doc.sections.map((s, i) => (
              <article key={s.id} id={s.id} data-legal-section className={`scroll-mt-28 ${i ? "mt-14 border-t border-ink/10 pt-14" : ""}`}>
                <h2 data-fade className="wide flex items-baseline gap-4 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-extrabold tracking-[-0.025em]">
                  <span className="text-[0.6em] text-gold-2 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  {s.heading}
                </h2>
                {s.body.map((b, k) =>
                  Array.isArray(b) ? (
                    <ul key={k} className="mt-5 grid gap-3">
                      {b.map((item) => (
                        <li key={item} className="flex gap-3 text-lg leading-relaxed text-navy-2">
                          <Spark className="mt-2 size-3 shrink-0 text-gold" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p key={k} className="mt-5 text-lg leading-relaxed text-navy-2">
                      {b}
                    </p>
                  ),
                )}
              </article>
            ))}

            <div data-pop className="mt-16 rounded-[28px] bg-ink p-7 text-white sm:p-9">
              <p className="wide text-2xl font-extrabold tracking-[-0.03em]">Questions about this page?</p>
              <p className="mt-3 leading-relaxed text-white/70">Your message goes straight to Steven.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={`mailto:${contact.email}`}>Email us</Button>
                <Button href={contact.phoneHref} tone="ghost">
                  {contact.phone}
                </Button>
              </div>
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {others.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={d.slug}
                    className="group flex items-center justify-between gap-4 rounded-[22px] bg-white px-6 py-5 transition-shadow duration-500 hover:shadow-[0_24px_50px_-28px_rgb(17_58_122/0.5)]"
                  >
                    <span>
                      <span className="block text-sm text-navy-2">Also read</span>
                      <span className="block font-semibold tracking-tight">
                        {d.title} {d.mark}
                      </span>
                    </span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
                      <ArrowSwap className="size-3.5" />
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
