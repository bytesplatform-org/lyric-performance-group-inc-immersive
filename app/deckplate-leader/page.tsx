import type { Metadata } from "next";
import { InnerShell } from "../_components/inner/shell";
import { ProgramPage } from "../_components/program-page";
import { LeaderStairs } from "../_components/program-signatures";
import { Mark } from "../_components/ui";
import { leaderDetail } from "../program-content";
import { JsonLd, programGraph } from "../structured-data";

export const metadata: Metadata = {
  // Full title: skips the "| Lyric Performance Group" suffix to stay under 60 characters.
  title: { absolute: "Supervisor & Team Lead Training for Manufacturers" },
  description:
    "On-site supervisor and team lead training for manufacturers in Waukesha and the Milwaukee area. Three sessions plus follow-ups. Request a consultation.",
  keywords: ["supervisor training Waukesha"],
  alternates: { canonical: "/deckplate-leader" },
};

export default function Page() {
  return (
    <InnerShell>
      <JsonLd data={programGraph(leaderDetail)} />
      <ProgramPage
        d={leaderDetail}
        title={
          <>
            Supervisor &amp; Team Lead Training for Manufacturers in <Mark>Waukesha</Mark> County
          </>
        }
        tagline="Lead yourself, your people, the mission"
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
