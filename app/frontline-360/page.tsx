import type { Metadata } from "next";
import { FrontlinePage } from "../_components/frontline-page";
import { InnerShell } from "../_components/inner/shell";

export const metadata: Metadata = {
  title: "Frontline 360",
  description:
    "Frontline 360 is a practical development system for those who lead work at the point of execution: Frontline Leader, Manager, Safety and Performance.",
};

export default function Page() {
  return (
    <InnerShell>
      <FrontlinePage />
    </InnerShell>
  );
}
