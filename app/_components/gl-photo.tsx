"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { startPhoto, type PhotoControls } from "../_gl/photo";
import { gsap, useGSAP, MQ } from "./gsap";

type Photo = { src: string; alt: string };

/**
 * One or more photos drawn through the photo shader: vivid colour with a
 * pool of light under the pointer, a noise-field change between photos and
 * a little scroll parallax. The DOM images are the fallback and the source
 * of the textures.
 */
export function GLPhoto({
  photos,
  active = 0,
  sizes,
  className = "",
  cursor,
}: {
  photos: Photo[];
  active?: number;
  sizes: string;
  className?: string;
  /** label for the pointer follower */
  cursor?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const controls = useRef<PhotoControls>({ from: active, to: active, progress: 1, shift: 0.5, color: 0 });
  const gl = useRef(false);

  useGSAP(
    () => {
      const el = root.current!;
      const imgs = Array.from(el.querySelectorAll("img"));
      const c = controls.current;
      const stop = startPhoto(canvas.current!, imgs, c, {
        onReady: () => {
          gl.current = true;
          gsap.to(canvas.current, { opacity: 1, duration: 0.6 });
        },
        onFail: () => {
          gl.current = false;
          gsap.set(canvas.current, { opacity: 0 });
        },
      });

      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          c,
          { shift: 0 },
          {
            shift: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      // touch screens have no pointer to hover with, so lift the photo as it scrolls through
      mm.add("(hover: none)", () => {
        gsap.to(c, {
          color: 1,
          duration: 1.4,
          ease: "power2.inOut",
          scrollTrigger: { trigger: el, start: "top 55%", end: "bottom 30%", toggleActions: "play reverse play reverse" },
        });
      });
      return () => stop();
    },
    { scope: root },
  );

  // switch photos
  useEffect(() => {
    const c = controls.current;
    if (c.to === active) return;
    const reduce = window.matchMedia(MQ.reduce).matches;
    c.from = c.progress < 0.5 ? c.from : c.to;
    c.to = active;
    gsap.fromTo(c, { progress: 0 }, { progress: 1, duration: reduce ? 0 : 1.3, ease: "power2.inOut", overwrite: true });
  }, [active]);

  return (
    <div ref={root} className={`relative overflow-hidden bg-coal ${className}`} data-cursor={cursor}>
      {photos.map((photo, i) => (
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          loading={photos.length > 1 ? "eager" : undefined}
          aria-hidden={i !== active}
          className={`object-cover saturate-[1.2] contrast-[1.05] transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <canvas ref={canvas} className="absolute inset-0 size-full opacity-0" aria-hidden />
    </div>
  );
}
