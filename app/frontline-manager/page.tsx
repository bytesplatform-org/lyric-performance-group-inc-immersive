import type { Metadata } from "next";
import { InnerShell } from "../_components/inner/shell";
import { ProgramPage } from "../_components/program-page";
import { BenchMap } from "../_components/program-signatures";
import { Mark } from "../_components/ui";
import { managerDetail } from "../program-content";

export const metadata: Metadata = {
  title: "Frontline Manager",
  description: "Six sessions for newly promoted frontline managers: own the area's results, lead through other leaders, make sound trade-offs and build the bench.",
};

export default function Page() {
  return (
    <InnerShell>
      <ProgramPage
        d={managerDetail}
        title={
          <>
            Lead the leaders, <Mark>build the bench</Mark>
          </>
        }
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
