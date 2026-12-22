"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { leader, navLinks, programs } from "../content";
import { gsap, ScrollTrigger, useGSAP, MQ } from "./gsap";
import { onIntro } from "./intro";
import { ArrowSwap } from "./ui";

const allPrograms = [leader, ...programs];

/**
 * Floating pill header. It drops in with the hero, tucks away on the way down
 * the page and returns on the way up. On small screens the links fold into a
 * panel under the pill.
 */
export function Nav() {
  const root = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      const pill = root.current?.querySelector<HTMLElement>("[data-pill]");
      if (!pill) return;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const off = onIntro((tl) => {
          tl.from(pill, { yPercent: -180, duration: 1.1, ease: "expo.out" }, "reveal+=0.3");
        });
        const st = ScrollTrigger.create({
          start: 240,
          end: "max",
          onUpdate: (self) => {
            if (root.current?.dataset.open === "true") return;
            gsap.to(pill, {
              yPercent: self.direction === 1 ? -180 : 0,
              duration: 0.5,
              ease: "power3.out",
              overwrite: "auto",
            });
          },
        });
        return () => {
          off();
          st.kill();
        };
      });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      const el = panel.current;
      if (!el) return;
      const reduce = window.matchMedia(MQ.reduce).matches;
      if (open) {
        gsap.set(el, { display: "block" });
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: -12, scale: 0.97 },
          { autoAlpha: 1, y: 0, scale: 1, duration: reduce ? 0 : 0.4, ease: "expo.out" },
        );
        if (!reduce) {
          gsap.from(el.querySelectorAll("li"), {
            autoAlpha: 0,
            y: 12,
            duration: 0.4,
            stagger: 0.04,
            delay: 0.05,
          });
        }
      } else {
        gsap.to(el, {
          autoAlpha: 0,
          y: -12,
          duration: reduce ? 0 : 0.25,
          onComplete: () => gsap.set(el, { display: "none" }),
        });
      }
    },
    { dependencies: [open] },
  );

  return (
    <header
      ref={root}
      data-open={open}
      className="pointer-events-none fixed inset-x-0 top-4 z-[70] flex justify-center px-4"
    >
      <div data-pill className="pointer-events-auto relative w-full max-w-[760px] lg:max-w-[920px]">
        <div className="flex h-14 items-center justify-between rounded-full border border-navy/10 bg-white/85 pr-1.5 pl-2 text-navy backdrop-blur-md">
          <Link href="/" className="flex items-center gap-2.5 text-[15px] font-semibold">
            <Image
              src="/images/logo-mark.png"
              alt="Lyric Performance Group"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span aria-hidden className="hidden lg:inline">Lyric Performance Group</span>
            <span aria-hidden className="lg:hidden">Lyric</span>
          </Link>
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-5 whitespace-nowrap lg:gap-7">
              {navLinks.map((link) =>
                link.label === "Programs" ? (
                  <ProgramsMenu key={link.href} href={link.href} />
                ) : (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[15px] text-navy-2 transition-colors duration-200 hover:text-navy"
                    >
                      {link.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="flex items-center gap-1.5">
            <Link
              href="/contact"
              className="flex h-11 items-center rounded-full bg-navy px-5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-gold hover:text-navy"
            >
              Contact
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="h2-menu"
              onClick={() => setOpen((value) => !value)}
              className="flex h-11 items-center rounded-full border border-navy/15 px-4 text-[15px] font-semibold md:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
        <div
          ref={panel}
          id="h2-menu"
          className="absolute inset-x-0 top-16 hidden rounded-[28px] border border-navy/10 bg-white p-3 text-navy md:!hidden"
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center rounded-2xl px-4 py-2 text-2xl leading-tight font-medium tracking-[-0.02em] transition-colors duration-200 hover:bg-mist"
                >
                  {link.mobile ?? link.label}
                </Link>
                {link.label === "Programs" && (
                  <ul className="mb-2 ml-4 border-l border-navy/10 pl-3">
                    {allPrograms.map((p) => (
                      <li key={p.href}>
                        <Link
                          href={p.href}
                          onClick={() => setOpen(false)}
                          className="flex h-11 items-center gap-3 rounded-xl px-3 text-lg text-navy-2 transition-colors duration-200 hover:bg-mist hover:text-navy"
                        >
                          <span className="text-xs font-bold text-gold tabular-nums">{p.number}</span>
                          {p.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}

/**
 * "Programs" in the bar, with the four programs dropping down beneath it on
 * hover or keyboard focus. The link itself still goes to the programs section.
 */
function ProgramsMenu({ href }: { href: string }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const show = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  // a short grace period so the pointer can cross the gap into the panel
  const hide = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 140);
  };

  return (
    <li
      className="relative"
      onPointerEnter={show}
      onPointerLeave={hide}
      onFocus={show}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hide();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <Link
        href={href}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="programs-menu"
        onClick={() => setOpen(false)}
        className={`flex items-center gap-1 text-[15px] transition-colors duration-200 hover:text-navy ${open ? "text-navy" : "text-navy-2"}`}
      >
        Programs
        <svg viewBox="0 0 12 12" aria-hidden className={`size-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
          <path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>

      {/* the padding bridges the gap between the bar and the panel */}
      <div
        id="programs-menu"
        className={`absolute top-full left-1/2 w-[440px] -translate-x-1/2 pt-6 transition-[opacity,translate,visibility] duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="rounded-[28px] border border-navy/10 bg-white p-2 text-navy shadow-[0_30px_60px_-30px_rgb(12_43_94/0.45)]">
          <ul>
            {allPrograms.map((p, i) => (
              <li
                key={p.href}
                style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}
                className={`transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                  open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                }`}
              >
                <Link
                  href={p.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-4 rounded-[20px] p-3 transition-colors duration-300 hover:bg-cream focus-visible:bg-cream"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mist text-sm font-bold text-navy tabular-nums transition-colors duration-300 group-hover:bg-gold group-hover:text-ink">
                    {p.number}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15px] font-semibold tracking-tight">{p.name}</span>
                    <span className="block text-[13px] text-navy-2">{p.format}</span>
                  </span>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full text-navy opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-2">
                    <ArrowSwap className="size-3.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/deckplate-system"
            onClick={() => setOpen(false)}
            className="mt-1 flex items-center justify-between rounded-[20px] bg-navy px-5 py-3.5 text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-gold hover:text-ink"
          >
            How the four fit together: The Deckplate System
            <ArrowSwap className="size-3.5" />
          </Link>
        </div>
      </div>
    </li>
  );
}
