import type { Metadata } from "next";
import { FrontlinePage } from "../_components/frontline-page";
import { InnerShell } from "../_components/inner/shell";

export const metadata: Metadata = {
  // Full title: skips the "| Lyric Performance Group" suffix to stay under 60 characters.
  title: { absolute: "Frontline 360 Leadership Development System" },
  description:
    "Frontline 360 is a leadership development program for manufacturers, covering supervisors, managers, safety and performance. Request a consultation.",
  keywords: ["leadership development program for manufacturers"],
  alternates: { canonical: "/frontline-360" },
};

export default function Page() {
  return (
    <InnerShell>
      <FrontlinePage />
    </InnerShell>
  );
}
