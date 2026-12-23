import type { Metadata } from "next";
import { FractionalPage } from "../_components/fractional-page";
import { InnerShell } from "../_components/inner/shell";
import { JsonLd, fractionalGraph } from "../structured-data";

export const metadata: Metadata = {
  // Full title: skips the "| Lyric Performance Group" suffix to stay under 60 characters.
  title: { absolute: "Fractional Operations Executive | Southeast Wisconsin" },
  description:
    "Part-time operations leadership for Wisconsin manufacturers: guide strategy, stabilize operations and strengthen leadership teams. Talk to Steven today.",
  keywords: ["fractional operations executive Wisconsin"],
  alternates: { canonical: "/fractional-executive-services" },
};

export default function Page() {
  return (
    <InnerShell>
      <JsonLd data={fractionalGraph} />
      <FractionalPage />
    </InnerShell>
  );
}
