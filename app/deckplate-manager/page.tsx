import type { Metadata } from "next";
import { InnerShell } from "../_components/inner/shell";
import { ProgramPage } from "../_components/program-page";
import { BenchMap } from "../_components/program-signatures";
import { Mark } from "../_components/ui";
import { managerDetail } from "../program-content";
import { JsonLd, programGraph } from "../structured-data";

export const metadata: Metadata = {
  // Full title: skips the "| Lyric Performance Group" suffix to stay under 60 characters.
  title: { absolute: "New Manager Training for Manufacturing Leaders" },
  description:
    "Six-session manager training for manufacturing: delegate, coach, hold leaders accountable and plan succession. On site in southeast Wisconsin. Call today.",
  keywords: ["manager training for manufacturing"],
  alternates: { canonical: "/deckplate-manager" },
};

export default function Page() {
  return (
    <InnerShell>
      <JsonLd data={programGraph(managerDetail)} />
      <ProgramPage
        d={managerDetail}
        title={
          <>
            <Mark>Manager</Mark> Training for Manufacturing Leaders
          </>
        }
        tagline="Lead the leaders, build the bench"
        signature={<BenchMap />}
        ctaTitle={
          <>
            Train your <Mark>relief</Mark>
          </>
        }
      />
    </InnerShell>
  );
}
