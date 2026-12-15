"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, MQ } from "./gsap";
import { useReveal } from "./reveal";
import { Sheen } from "./sheen";
import { Spark } from "./ui";

/**
 * The opening panel of an inner page: drifting navy and gold light behind a large
 * headline, a crumb back to home, an intro and an optional piece on the side.
 * As the page scrolls the copy drifts up and the panel's corners round off.
 */
export function PageHero({
  crumb,
  title,
  tagline,
  intro,
  actions,
  aside,
}: {
  crumb: string;
  title: ReactNode;
  /** the page's slogan, under a longer, descriptive headline, which is set smaller to fit */
  tagline?: string;
  intro?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-hero-copy]", { yPercent: -12, opacity: 0.35, ease: "none", scrollTrigger: scrub });
        gsap.to("[data-hero-aside]", { yPercent: 8, ease: "none", scrollTrigger: scrub });
        gsap.fromTo(
          "[data-hero-panel]",
          { borderBottomLeftRadius: "40px", borderBottomRightRadius: "40px" },
          { borderBottomLeftRadius: "120px", borderBottomRightRadius: "120px", ease: "none", scrollTrigger: scrub },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative">
      <div data-hero-panel className="relative overflow-hidden rounded-b-[40px] bg-ink">
        <Sheen />
        <div
          className={`relative mx-auto grid max-w-[1240px] gap-12 px-5 pt-36 pb-16 sm:px-8 sm:pt-44 sm:pb-24 ${
            aside ? "lg:grid-cols-[1.35fr_1fr] lg:items-end" : ""
          }`}
        >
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
                <li aria-current="page">{crumb}</li>
              </ol>
            </nav>
            <h1 data-split className={`display mt-8 ${tagline ? "text-[clamp(2.35rem,5.3vw,5rem)]" : "text-[clamp(2.9rem,7.6vw,7.4rem)]"}`}>
              {title}
            </h1>
            {tagline && (
              <p data-fade className="wide mt-6 text-[clamp(1.25rem,2.1vw,1.8rem)] leading-tight font-extrabold tracking-[-0.025em] text-gold">
                {tagline}
              </p>
            )}
            {intro && (
              <p data-fade className={`${tagline ? "mt-5" : "mt-8"} max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl`}>
                {intro}
              </p>
            )}
            {actions && (
              <div data-fade className="mt-10 flex flex-wrap gap-3">
                {actions}
              </div>
            )}
          </div>
          {aside && (
            <div data-hero-aside className="relative">
              {aside}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
