import type { Metadata } from "next";
import { InnerShell } from "../_components/inner/shell";
import { ProgramPage } from "../_components/program-page";
import { PerformanceSignature, RunChartCard } from "../_components/program-signatures";
import { Mark } from "../_components/ui";
import { performanceDetail } from "../program-content";

export const metadata: Metadata = {
  title: "Frontline Performance",
  description: "Leads and managers learn to lead from the board with the data the plant already has: read it, see problems coming, act on it and talk about it without blame.",
};

export default function Page() {
  return (
    <InnerShell>
      <ProgramPage
        d={performanceDetail}
        title={
          <>
            Lead from the board, <Mark>shift by shift</Mark>
          </>
        }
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
