import type { Metadata } from "next";
import { InnerShell } from "../_components/inner/shell";
import { ProgramPage } from "../_components/program-page";
import { LeaderStairs } from "../_components/program-signatures";
import { Mark } from "../_components/ui";
import { leaderDetail } from "../program-content";

export const metadata: Metadata = {
  title: "Frontline Leader",
  description: "Three sessions that turn a new frontline supervisor into a leader who leads themselves, their people and the mission, with a 30-Day Action Plan and two follow-ups.",
};

export default function Page() {
  return (
    <InnerShell>
      <ProgramPage
        d={leaderDetail}
        title={
          <>
            Lead yourself, your people, <Mark>the mission</Mark>
          </>
        }
        signature={<LeaderStairs />}
        ctaTitle={
          <>
            Lead where the work <Mark>gets done</Mark>
          </>
        }
      />
    </InnerShell>
  );
}
