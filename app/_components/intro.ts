"use client";

/**
 * Lets the loader and the hero share one clock. The hero registers its
 * entrance with `onIntro`; the loader builds a timeline and hands it to every
 * registered entrance (they place themselves at its "reveal" label).
 * Entrances that register after the hand-off join the same timeline.
 */
type Entrance = (tl: gsap.core.Timeline) => void;

const entrances = new Set<Entrance>();
let timeline: gsap.core.Timeline | null = null;

export function onIntro(fn: Entrance) {
  if (timeline) {
    fn(timeline);
    return () => {};
  }
  entrances.add(fn);
  return () => entrances.delete(fn);
}

export function playIntro(tl: gsap.core.Timeline) {
  if (timeline) return;
  timeline = tl;
  entrances.forEach((fn) => fn(tl));
  entrances.clear();
}
