import { Marquee } from "./marquee";
import { Asterisk, Spark } from "./ui";

/**
 * Two bands crossing under a hero, as on the home page: a thin white one
 * running one way and a bold gold one running the other.
 */
export function CrossRibbons({ white, gold, label }: { white: string[]; gold: string[]; label: string }) {
  return (
    <section aria-label={label} className="relative z-10 -mt-8 overflow-hidden py-14 sm:-mt-12 sm:py-20">
      <div aria-hidden className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[2.5deg] bg-white py-3 text-ink sm:py-4">
        <Marquee speed={44} reverse>
          {white.map((n) => (
            <span key={n} className="flex items-center gap-6 pr-6 text-base font-semibold whitespace-nowrap sm:text-lg">
              {n}
              <Spark className="size-4 text-gold" />
            </span>
          ))}
        </Marquee>
      </div>
      <div aria-hidden className="relative -rotate-[2.5deg] bg-gold py-4 text-ink shadow-[0_20px_60px_-20px_rgb(201_165_90/0.45)] sm:py-5">
        <Marquee speed={34}>
          {gold.map((n) => (
            <span
              key={n}
              className="wide flex items-center gap-8 pr-8 text-[clamp(1.6rem,3.6vw,3.2rem)] leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap"
            >
              {n}
              <Asterisk className="size-[0.7em] spin-slow" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
