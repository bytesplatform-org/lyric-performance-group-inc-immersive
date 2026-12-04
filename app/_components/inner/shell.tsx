import type { ReactNode } from "react";
import { Interactions } from "../interactions";
import { Nav } from "../nav";
import { Footer } from "../sections";
import { SmoothScroll } from "../smooth-scroll";

/**
 * The frame for inner pages: the home page's nav, footer, smooth scroll and
 * pointer interactions, without the loader or any WebGL (no pointer trail).
 */
export function InnerShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SmoothScroll />
      <Interactions />
      <Nav />
      <main>{children}</main>
      <Footer />
    </>
  );
}
