import type { Metadata } from "next";
import { InnerShell } from "../_components/inner/shell";
import { ProgramPage } from "../_components/program-page";
import { PerformanceSignature, RunChartCard } from "../_components/program-signatures";
import { Mark } from "../_components/ui";
import { performanceDetail } from "../program-content";
import { JsonLd, programGraph } from "../structured-data";

export const metadata: Metadata = {
  // Full title: skips the "| Lyric Performance Group" suffix to stay under 60 characters.
  title: { absolute: "Leading With Data: KPI Training for Supervisors" },
  description:
    "KPI training that teaches supervisors and managers to lead with the production metrics your plant already tracks. On site in Wisconsin. Get in touch.",
  keywords: ["KPI training for supervisors"],
  alternates: { canonical: "/deckplate-data" },
};

export default function Page() {
  return (
    <InnerShell>
      <JsonLd data={programGraph(performanceDetail)} />
      <ProgramPage
        d={performanceDetail}
        title={
          <>
            KPI Training for Supervisors: Leading With <Mark>Data</Mark>
          </>
        }
        tagline="Lead from the board, shift by shift"
        signature={<PerformanceSignature />}
        overlay={<RunChartCard />}
        ctaTitle={
          <>
            Make the numbers <Mark>lead</Mark>
          </>
        }
      />
    </InnerShell>
  );
}
