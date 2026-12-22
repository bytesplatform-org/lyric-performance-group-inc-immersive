"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { programs, leader } from "../content";
import { gsap, MQ } from "./gsap";
import { Spark } from "./ui";

/* State the pages read while they mount. */
let navigated = false;
let covering = false;

/** True once the visitor has moved between pages in this tab (the home loader only plays on a fresh load). */
export const hasNavigated = () => navigated;
/** True while the curtain hides the page, so entrances can wait for it to lift. */
export const isCovering = () => covering;
/** How long a mounting page should hold its entrance so it plays as the curtain lifts. */
export const entranceDelay = () => (covering ? 0.45 : 0);

const names: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/deckplate-system": "The Deckplate System",
  "/blog": "Blog",
  "/contact": "Contact",
  "/privacy-policy": "Privacy",
  "/terms-and-conditions": "Terms",
  "/accessibility-statement": "Accessibility",
  "/fractional-executive-services": "Fractional",
  [leader.href]: leader.name,
  ...Object.fromEntries(programs.map((p) => [p.href, p.name])),
};

function nameFor(path: string) {
  if (names[path]) return names[path];
  if (path.startsWith("/post/")) return "Blog";
  const last = path.split("/").filter(Boolean).pop() ?? "";
  return last.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());
}

/**
 * The curtain between pages. A gold panel and a navy panel rise over the
 * page with the destination's name, the route changes underneath, then
 * they lift away off the top, as the opening loader does. Every same-site
 * link goes through it, and so do the browser's back and forward buttons.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const busy = useRef(false);
  const first = useRef(true);
  const current = useRef(pathname);
  const fallback = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Lift the curtain once the new page has rendered.
  useEffect(() => {
    current.current = pathname;
    if (first.current) {
      first.current = false;
      return;
    }
    if (!covering) return;
    clearTimeout(fallback.current);
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => reveal());
    });
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const panels = () => root.current!.querySelectorAll<HTMLElement>("[data-curtain]");

  function reveal() {
    const el = root.current;
    if (!el) return;
    gsap
      .timeline({
        defaults: { ease: "expo.inOut" },
        onStart: () => {
          covering = false;
        },
        onComplete: () => {
          gsap.set(el, { autoAlpha: 0 });
          busy.current = false;
        },
      })
      .to("[data-curtain-label]", { yPercent: -110, duration: 0.6, ease: "expo.in" }, 0)
      .to(
        panels(),
        {
          yPercent: -100,
          borderBottomLeftRadius: "50% 18vh",
          borderBottomRightRadius: "50% 18vh",
          duration: 1.05,
          stagger: { each: 0.1, from: "end" },
        },
        0.2,
      );
  }

  function cover(onCovered: () => void, instant = false) {
    const el = root.current!;
    covering = true;
    gsap.killTweensOf([el, ...panels(), "[data-curtain-label]"]);
    gsap.set(el, { autoAlpha: 1 });
    if (instant) {
      gsap.set(panels(), { yPercent: 0, borderRadius: 0 });
      gsap.set("[data-curtain-label]", { yPercent: 0 });
      onCovered();
      return;
    }
    gsap
      .timeline({ defaults: { ease: "expo.inOut" }, onComplete: onCovered })
      .fromTo(
        panels(),
        { yPercent: 100, borderTopLeftRadius: "50% 18vh", borderTopRightRadius: "50% 18vh", borderBottomLeftRadius: 0, borderBottomRightRadius: 0 },
        { yPercent: 0, borderTopLeftRadius: "0% 0vh", borderTopRightRadius: "0% 0vh", duration: 0.9, stagger: 0.1 },
      )
      .fromTo("[data-curtain-label]", { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: "expo.out" }, 0.5);
  }

  // Send every same-site link through the curtain.
  useEffect(() => {
    const go = (href: string, path: string) => {
      if (busy.current) return;
      busy.current = true;
      navigated = true;
      setLabel(nameFor(path));
      if (window.matchMedia(MQ.reduce).matches) {
        busy.current = false;
        router.push(href);
        return;
      }
      cover(() => {
        router.push(href);
        // if the route never arrives (an error), don't leave the page hidden
        fallback.current = setTimeout(reveal, 5000);
      });
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href || a.hasAttribute("download")) return;
      if (a.target && a.target !== "_self") return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      // links within the page (or to the page itself) scroll as usual
      if (url.pathname === window.location.pathname) return;
      e.preventDefault();
      go(url.pathname + url.search + url.hash, url.pathname);
    };

    // back and forward: the page is already changing, so drop the curtain at once and lift it on arrival
    const onPop = () => {
      if (window.matchMedia(MQ.reduce).matches) return;
      if (window.location.pathname === current.current) return;
      navigated = true;
      busy.current = true;
      setLabel(nameFor(window.location.pathname));
      cover(() => {
        fallback.current = setTimeout(reveal, 5000);
      }, true);
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  return (
    <div ref={root} aria-hidden className="invisible fixed inset-0 z-[110] opacity-0">
      <div data-curtain className="absolute inset-0 bg-gold" />
      <div data-curtain className="absolute inset-0 flex flex-col justify-between bg-ink p-6 text-white sm:p-10">
        <div className="flex items-center gap-3 text-sm font-semibold">
          <Spark className="twinkle size-4 text-gold" />
          Lyric Performance Group
        </div>
        <div className="overflow-hidden pb-[0.08em]">
          <p
            data-curtain-label
            className="wide flex items-center gap-[0.3em] text-[clamp(2.6rem,9vw,8.5rem)] leading-none font-extrabold tracking-[-0.045em]"
          >
            {label}
            <Spark className="size-[0.45em] shrink-0 text-gold spin-slow" />
          </p>
        </div>
        <div className="h-px w-full bg-white/15" />
      </div>
    </div>
  );
}
