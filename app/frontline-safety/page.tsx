import type { Metadata } from "next";
import { InnerShell } from "../_components/inner/shell";
import { ProgramPage } from "../_components/program-page";
import { SafetyCadence } from "../_components/program-signatures";
import { Mark } from "../_components/ui";
import { safetyDetail } from "../program-content";

export const metadata: Metadata = {
  title: "Frontline Safety",
  description: "A leadership development program for every level of a site: who owns what on safety, how concerns move up and decisions come back down, and the cadence that keeps it going.",
};

export default function Page() {
  return (
    <InnerShell>
      <ProgramPage
        d={safetyDetail}
        title={
          <>
            Own it, communicate it, <Mark>sustain it</Mark>
          </>
        }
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
