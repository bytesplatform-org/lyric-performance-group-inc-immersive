"use client";

import Link from "next/link";
import { useRef } from "react";
import { allPosts } from "../content";
import { postBodies } from "../post-content";
import { CrossRibbons } from "./cross-ribbons";
import { gsap, useGSAP, MQ } from "./gsap";
import { PageHero } from "./page-hero";
import { entranceDelay } from "./page-transition";
import { useReveal } from "./reveal";
import { Cta } from "./sections";
import { Sheen } from "./sheen";
import { ArrowSwap, Mark, Spark } from "./ui";

export function BlogPage() {
  return (
    <>
      <PageHero
        crumb="Blog"
        title={
          <>
            Notes from the <Mark>DeckPlate</Mark>
          </>
        }
        intro="Short reads on leading at the point of execution: who trains the frontline leader, what good support looks like, and how plants raise their standards on safety and efficiency."
        aside={<Stack />}
      />
      <CrossRibbons
        label={`Topics: ${topics.join(", ")}`}
        white={allPosts.map((p) => p.title)}
        gold={topics}
      />
      <Articles />
      <Cta bg="bg-fog" shader={false} />
    </>
  );
}

const topics = ["Frontline leadership", "Safety", "Efficiency", "Employee development", "Coaching"];

/** topic and reading time for a post */
const meta = (slug: string) => postBodies.find((p) => p.slug === slug)!;

/** The three newest articles as cards dealt one under another as the page arrives. */
function Stack() {
  const root = useRef<HTMLDivElement>(null);
  const cards = allPosts.slice(0, 3);
  const tones = ["bg-white text-ink", "bg-gold text-ink", "border border-white/12 bg-coal text-white"];
  const turn = [-2.5, 1.5, -1];
  const shift = ["lg:mr-10", "lg:ml-10", "lg:mr-4"];

  useGSAP(
    () => {
      const els = gsap.utils.toArray<HTMLElement>("[data-card]");
      gsap.set(els, { rotate: (i: number) => turn[i] });
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from(els, {
          x: 160,
          rotate: 12,
          opacity: 0,
          duration: 1.3,
          stagger: 0.12,
          ease: "expo.out",
          delay: 0.35 + entranceDelay(),
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="mx-auto flex w-full max-w-[460px] flex-col gap-3 lg:mr-0">
      {cards.map((post, i) => (
        <Link
          key={post.href}
          href={post.href}
          data-card
          className={`group flex items-center gap-4 rounded-[24px] p-4 pl-5 shadow-[0_24px_50px_-28px_rgb(0_0_0/0.55)] transition-[translate] duration-500 hover:-translate-y-1.5 ${tones[i]} ${shift[i]}`}
        >
          <span className="min-w-0 flex-1">
            <span className={`text-xs font-semibold ${i === 2 ? "text-white/55" : "text-ink/60"}`}>{post.date}</span>
            <span className="mt-1 line-clamp-2 block text-[1.08rem] leading-snug font-semibold tracking-[-0.02em]">
              {post.title}
            </span>
          </span>
          <span
            className={`grid size-11 shrink-0 place-items-center rounded-full ${i === 2 ? "bg-gold text-ink" : "bg-ink text-white"}`}
          >
            <ArrowSwap className="size-4" />
          </span>
        </Link>
      ))}
    </div>
  );
}

function Articles() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);
  const [lead, ...rest] = allPosts;

  return (
    <section ref={root} aria-label="Articles" className="light bg-fog px-5 pt-20 pb-24 text-ink sm:px-8 sm:pt-24">
      <div className="mx-auto max-w-[1240px]">
        <Link
          href={lead.href}
          data-pop
          className="group relative block overflow-hidden rounded-[32px] bg-navy text-white"
          data-cursor="Read"
        >
          <Sheen />
          <span className="relative grid gap-10 p-7 sm:p-12 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <span>
              <span className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-gold px-3 py-1.5 text-xs font-bold text-ink">Latest</span>
                <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold">{lead.date}</span>
                <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold">{meta(lead.slug).minutes} min read</span>
              </span>
              <span className="display mt-8 block text-[clamp(2.2rem,4.6vw,4.2rem)]">{lead.title}</span>
            </span>
            <span className="flex flex-col gap-8 lg:items-end">
              <span className="text-lg leading-relaxed text-white/75">{lead.excerpt}</span>
              <span className="inline-flex items-center gap-3 font-semibold">
                Read the article
                <span className="grid size-12 place-items-center rounded-full bg-gold text-ink transition-transform duration-500 ease-(--ease-back) group-hover:scale-110 group-hover:rotate-[360deg]">
                  <ArrowSwap className="size-4" />
                </span>
              </span>
            </span>
          </span>
        </Link>

        <div className="mt-16 flex items-center gap-4">
          <h2 className="text-2xl font-semibold tracking-tight">More articles</h2>
          <Spark className="size-4 text-gold" />
          <span className="h-px flex-1 bg-ink/12" />
        </div>

        <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, i) => (
            <li key={post.href} data-pop className={i === 0 ? "lg:col-span-2" : ""}>
              <Link
                href={post.href}
                className="group relative flex h-full min-h-[320px] flex-col justify-between gap-10 overflow-hidden rounded-[28px] bg-white p-7 transition-colors duration-500 hover:bg-gold"
              >
                <span className="flex items-center justify-between gap-4">
                  <span className="flex flex-wrap gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-fog px-3 py-1.5 transition-colors duration-500 group-hover:bg-ink group-hover:text-white">
                      {meta(post.slug).topic}
                    </span>
                    <span className="rounded-full bg-fog px-3 py-1.5 transition-colors duration-500 group-hover:bg-white/60">
                      {post.date} · {meta(post.slug).minutes} min
                    </span>
                  </span>
                  <span className="grid size-12 place-items-center rounded-full bg-ink text-white transition-transform duration-500 ease-(--ease-back) group-hover:scale-110 group-hover:rotate-[360deg]">
                    <ArrowSwap className="size-4" />
                  </span>
                </span>
                <span>
                  <span className="block text-[1.6rem] leading-[1.12] font-semibold tracking-[-0.03em]">{post.title}</span>
                  <span className="mt-4 line-clamp-3 block text-[0.98rem] leading-relaxed text-navy-2 transition-colors duration-500 group-hover:text-ink/80">
                    {post.excerpt}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
