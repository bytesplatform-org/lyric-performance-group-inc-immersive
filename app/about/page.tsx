import type { Metadata } from "next";
import { AboutPage } from "../_components/about-page";
import { InnerShell } from "../_components/inner/shell";
import { JsonLd, breadcrumb } from "../structured-data";

export const metadata: Metadata = {
  // Full title: skips the "| Lyric Performance Group" suffix to stay under 60 characters.
  title: { absolute: "About Steven Wieske | Veteran-Owned, Pewaukee WI" },
  description:
    "Steven Wieske: Navy veteran and former plant manager with 20+ years in manufacturing operations. Veteran-owned, based in Pewaukee, WI. Meet Steven.",
  keywords: ["veteran-owned manufacturing consultant"],
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <InnerShell>
      <JsonLd data={breadcrumb(["About", "/about"])} />
      <AboutPage />
    </InnerShell>
  );
}
