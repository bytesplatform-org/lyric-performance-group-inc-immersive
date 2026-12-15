import type { Metadata } from "next";
import { Hero } from "./_components/hero";
import { Interactions } from "./_components/interactions";
import { Loader } from "./_components/loader";
import { Nav } from "./_components/nav";
import { Programs } from "./_components/programs";
import {
  About,
  Cta,
  Footer,
  FractionalBand,
  Heritage,
  HowItRuns,
  PillarsMarquee,
  Posts,
  Ribbons,
  Stats,
} from "./_components/sections";
import { SmoothScroll } from "./_components/smooth-scroll";
import { Trail } from "./_components/trail";
import { Mark } from "./_components/ui";
import { serviceArea } from "./content";

export const metadata: Metadata = {
  // Full title: skips the "| Lyric Performance Group" suffix to stay under 60 characters.
  title: { absolute: "Manufacturing Leadership Training | Waukesha, WI" },
  description:
    "On-site leadership training for supervisors, team leads and managers at Wisconsin manufacturers. Serving Waukesha County. Request a consultation.",
  keywords: ["manufacturing leadership training Wisconsin"],
  alternates: { canonical: "/" },
};

// Runs before anything paints: a reload always opens at the top of the page,
// and with motion on, scrolling is held until the loader lifts (globals.css
// reads data-loading; the loader removes it).
const scrollTop = `history.scrollRestoration="manual";window.scrollTo(0,0);if(matchMedia("(prefers-reduced-motion: no-preference)").matches)document.documentElement.setAttribute("data-loading","");`;

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: scrollTop }} />
      <noscript>
        <style>{`.loader{display:none!important}`}</style>
      </noscript>
      <SmoothScroll />
      <Interactions />
      <Trail />
      <Loader />
      <Nav />
      <main>
        <Hero />
        <Ribbons />
        <Stats />
        <About />
        <Programs />
        <PillarsMarquee />
        <HowItRuns />
        <Heritage />
        <FractionalBand />
        <Posts />
        <Cta
          title={
            <>
              Bring frontline leadership training to <Mark>your plant</Mark>
            </>
          }
          text={`Serving manufacturers across ${serviceArea}.`}
        />
      </main>
      <Footer />
    </>
  );
}
