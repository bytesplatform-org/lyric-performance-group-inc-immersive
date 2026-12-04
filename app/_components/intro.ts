"use client";

/**
 * Lets the loader and the hero share one clock. The hero registers its
 * entrance with `onIntro`; the loader builds a timeline and hands it to every
 * registered entrance (they place themselves at its "reveal" label).
 * Entrances that register after the hand-off join the same timeline while it
 * is still running. Once it has finished there is nothing to join: the
 * element is simply shown (this is what a page reached later, without a
 * loader, gets).
 */
type Entrance = (tl: gsap.core.Timeline) => void;

const entrances = new Set<Entrance>();
let timeline: gsap.core.Timeline | null = null;

export function onIntro(fn: Entrance) {
  if (timeline) {
    if (timeline.isActive() || timeline.progress() < 1) fn(timeline);
    return () => {};
  }
  entrances.add(fn);
  return () => entrances.delete(fn);
}

export function playIntro(tl: gsap.core.Timeline) {
  timeline = tl;
  entrances.forEach((fn) => fn(tl));
  entrances.clear();
}

/** Forget the last intro, so the page mounting now can run its own. */
export function resetIntro() {
  timeline = null;
}
