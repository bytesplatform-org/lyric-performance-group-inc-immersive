"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { contact, leader } from "../content";
import { gsap, SplitText, useGSAP, MQ } from "./gsap";
import { onIntro } from "./intro";
import { Button, CircleBadge, Mark, Spark } from "./ui";

// Stock clips from Mixkit, played one after another behind the headline.
const clips = ["walkthrough", "inspector", "floor", "corridor"];
const HOLD = 7000;
const FADE = 1400;

/**
 * Four clips crossfading over the hero photo. Only the clip on screen and the
 * one after it are ever downloaded, playback stops while the hero is out of
 * view, and with reduced motion nothing loads and the photo stays.
 */
function HeroVideos() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el || !window.matchMedia(MQ.motion).matches) return;
    const videos = Array.from(el.querySelectorAll("video"));
    const source = (i: number) => `/videos/hero-${clips[i]}.mp4`;
    let current = -1;
    let visible = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const pauses = new Set<ReturnType<typeof setTimeout>>();

    const show = (i: number) => {
      const video = videos[i];
      if (!video.getAttribute("src")) video.src = source(i);
      if (i !== current) video.currentTime = 0;
      video
        .play()
        .then(() => {
          if (!visible) return video.pause();
          const previous = current;
          current = i;
          videos.forEach((other, n) => {
            other.style.opacity = n === i ? "1" : "0";
          });
          if (previous >= 0 && previous !== i) {
            const id = setTimeout(() => {
              pauses.delete(id);
              if (current !== previous) videos[previous].pause();
            }, FADE);
            pauses.add(id);
          }
          // Fetch the next clip while this one plays.
          const next = (i + 1) % videos.length;
          if (!videos[next].getAttribute("src")) {
            videos[next].preload = "auto";
            videos[next].src = source(next);
          }
          clearTimeout(timer);
          timer = setTimeout(() => show(next), HOLD);
        })
        .catch(() => {});
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      clearTimeout(timer);
      if (visible) show(Math.max(current, 0));
      else videos.forEach((video) => video.pause());
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
      pauses.forEach(clearTimeout);
      videos.forEach((video) => video.pause());
    };
  }, []);

  return (
    <div ref={wrap} aria-hidden="true" className="absolute inset-0">
      {clips.map((clip) => (
        <video
          key={clip}
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-[1400ms] ease-in-out"
        />
      ))}
    </div>
  );
}

/**
 * The opening card: black-and-white plant footage over the crew photo, the tagline
 * with its two key words in pills, a turning badge down to the programs and
 * the three Deckplate Leader pillars. Scrolling away, the card shrinks back
 * into the page and its corners round off.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        gsap.set(media.current, { scale: 1.25, filter: "brightness(0)" });
        const split = SplitText.create("[data-hero-title]", { type: "words", mask: "words" });
        const marks = gsap.utils.toArray<HTMLElement>("[data-hero-title] [data-mark]");
        gsap.set(split.words, { yPercent: 120 });
        gsap.set(marks, { scaleX: 0 });
        gsap.set("[data-hero-in]", { y: 40, opacity: 0 });
        gsap.set("[data-hero-badge]", { scale: 0, rotate: -120 });
        gsap.set(card.current, { clipPath: "inset(12% 8% 12% 8% round 40px)" });

        const off = onIntro((tl) => {
          tl.to(card.current, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.6, ease: "expo.inOut" }, "reveal-=0.45")
            .to(media.current, { scale: 1, filter: "brightness(1)", duration: 2.4, ease: "power2.out" }, "reveal-=0.3")
            .to(split.words, { yPercent: 0, duration: 1.3, stagger: 0.07, ease: "expo.out" }, "reveal+=0.15")
            .to(marks, { scaleX: 1, duration: 1, stagger: 0.15, ease: "expo.inOut" }, "reveal+=0.5")
            .to("[data-hero-in]", { y: 0, opacity: 1, duration: 1.1, stagger: 0.08, ease: "expo.out" }, "reveal+=0.6")
            .to("[data-hero-badge]", { scale: 1, rotate: 0, duration: 1.4, ease: "expo.out" }, "reveal+=0.8");
        });

        // leaving: the card sinks back, photo pushes in, words drift up
        const out = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        out
          .to(card.current, { scale: 0.9, borderRadius: 40, ease: "none" }, 0)
          .fromTo(
            "[data-hero-photo]",
            // an explicit start: from an unset filter GSAP would begin at brightness(0)
            { scale: 1, yPercent: 0, filter: "brightness(1)" },
            { scale: 1.12, yPercent: 4, filter: "brightness(0.45)", ease: "none" },
            0,
          )
          .to("[data-hero-content]", { yPercent: -18, opacity: 0.2, ease: "none" }, 0);

        return () => {
          off();
          split.revert();
          out.kill();
        };
      });

    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-[100svh] min-h-[820px] sm:min-h-[720px]" aria-labelledby="hero-title">
      <div
        ref={card}
        className="absolute inset-0 overflow-hidden bg-ink will-change-transform"
      >
        <div data-hero-photo className="absolute inset-0">
          <div ref={media} className="absolute inset-0">
            <div className="absolute inset-0 saturate-[1.15] contrast-[1.12] brightness-[1.06] hue-rotate-[22deg]">
              <Image src="/images/hero.jpg" alt="Plant leaders in hard hats talking on a manufacturing floor" fill preload sizes="100vw" className="object-cover" />
              <HeroVideos />
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(12_43_94/0.4)_0%,rgb(12_43_94/0)_25%,rgb(12_43_94/0)_55%,rgb(12_43_94/0.85)_100%)]" />
        {/* Keeps the headline readable over the colour footage. */}
        <div className="pointer-events-none absolute inset-0 bg-ink/45 sm:hidden" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(12_43_94/0.5)_0%,rgb(12_43_94/0.15)_45%,rgb(12_43_94/0)_65%)]" />

        <div
          data-hero-content
          className="pointer-events-none relative mx-auto flex h-full max-w-[1320px] flex-col justify-end px-5 pt-28 pb-8 sm:px-8 sm:pb-12"
        >

          <h1
            id="hero-title"
            data-hero-title
            className="display max-w-[17ch] text-[clamp(2.5rem,min(6.6vw,12svh),7rem)]"
          >
            Manufacturing <Mark>Leadership</Mark> Training for Wisconsin <Mark>Plants</Mark>
          </h1>
          <p
            data-hero-in
            className="wide mt-6 text-[clamp(1.25rem,2.4vw,2.2rem)] leading-tight font-extrabold tracking-[-0.025em] text-gold"
          >
            Leadership at the Point of Execution
          </p>

          <div className="mt-5 flex flex-col gap-8 sm:mt-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p data-hero-in className="max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                Lyric Performance Group provides manufacturing leadership training in Wisconsin for the supervisors,
                leads and managers who run the work, on site and around your shifts.
              </p>
              <div data-hero-in className="pointer-events-auto mt-7 flex flex-wrap gap-3">
                <Button href="/contact">Talk to Steven</Button>
                <Button href="#programs" tone="ghost">
                  See the programs
                </Button>
                <Button href={contact.phoneHref} tone="ghost">
                  {contact.phone}
                </Button>
              </div>
            </div>

            <ul className="flex flex-wrap gap-2 lg:mb-2">
              {leader.pillars.map((pillar) => (
                <li
                  key={pillar}
                  data-hero-in
                  className="flex items-center gap-2 rounded-full border border-white/15 bg-ink/40 px-4 py-2 text-sm font-medium backdrop-blur-md"
                >
                  <Spark className="size-3 text-gold" />
                  {pillar}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-hero-badge className="absolute top-28 right-5 hidden text-white sm:block md:top-auto md:right-10 md:bottom-[42%]">
          <CircleBadge
            text="The Deckplate System • On site • On shift • "
            href="#programs"
            label="Scroll to the programs"
            className="bg-ink/30 backdrop-blur-md"
          />
        </div>
      </div>
    </section>
  );
}
