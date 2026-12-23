import type { Metadata } from "next";
import { InnerShell } from "../_components/inner/shell";
import { ProgramPage } from "../_components/program-page";
import { SafetyCadence } from "../_components/program-signatures";
import { Mark } from "../_components/ui";
import { safetyDetail } from "../program-content";
import { JsonLd, programGraph } from "../structured-data";

export const metadata: Metadata = {
  // Full title: skips the "| Lyric Performance Group" suffix to stay under 60 characters.
  title: { absolute: "Safety Leadership & Communication Training" },
  description:
    "Safety leadership training for plant teams: safety communication, shift handoffs, pre-job briefings and after action reviews. Ask about on-site sessions.",
  keywords: ["safety leadership training"],
  alternates: { canonical: "/deckplate-safety" },
};

export default function Page() {
  return (
    <InnerShell>
      <JsonLd data={programGraph(safetyDetail)} />
      <ProgramPage
        d={safetyDetail}
        title={
          <>
            <Mark>Safety</Mark> Leadership Training for Manufacturing Teams
          </>
        }
        tagline="Own it, communicate it, sustain it"
        signature={<SafetyCadence />}
        ctaTitle={
          <>
            Every shift starts <Mark>with safety</Mark>
          </>
        }
      />
    </InnerShell>
  );
}
