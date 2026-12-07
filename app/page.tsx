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
        <Cta />
      </main>
      <Footer />
    </>
  );
}
