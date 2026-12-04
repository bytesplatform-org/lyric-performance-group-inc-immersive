"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MQ } from "./gsap";
import { entranceDelay } from "./page-transition";

/**
 * A photo for the pages without WebGL. It opens out of a narrower frame as
 * it comes up the screen while the picture settles from a slight zoom; a
 * hero photo (`onLoad`) rises open from the bottom as the page arrives.
 */
export function Photo({
  src,
  alt,
  sizes,
  className = "",
  imgClassName = "",
  onLoad = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  /** open when the page arrives instead of on scroll */
  onLoad?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const img = el.querySelector("img");
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const r = getComputedStyle(el).borderTopLeftRadius;
        if (onLoad) {
          const tl = gsap.timeline({ delay: 0.2 + entranceDelay() });
          tl.fromTo(
            el,
            { clipPath: `inset(100% 0% 0% 0% round ${r})` },
            { clipPath: `inset(0% 0% 0% 0% round ${r})`, duration: 1.5, ease: "expo.inOut" },
          ).from(img, { scale: 1.35, duration: 2, ease: "expo.out" }, 0.3);
          return;
        }
        const scrub = { trigger: el, start: "top 95%", end: "center 55%", scrub: true };
        gsap.fromTo(
          el,
          { clipPath: `inset(10% 12% 10% 12% round ${r})` },
          { clipPath: `inset(0% 0% 0% 0% round ${r})`, ease: "none", scrollTrigger: scrub },
        );
        gsap.fromTo(img, { scale: 1.22 }, { scale: 1, ease: "none", scrollTrigger: { ...scrub, end: "bottom top" } });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`relative overflow-hidden bg-coal ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={onLoad} className={`object-cover ${imgClassName}`} />
    </div>
  );
}
