import type { Metadata } from "next";
import { AboutPage } from "../_components/about-page";
import { InnerShell } from "../_components/inner/shell";

export const metadata: Metadata = {
  title: "About",
  description:
    "Steven Wieske and Lyric Performance Group: a Wisconsin-based operational leadership and business performance advisory firm serving industrial and manufacturing organizations.",
};

export default function Page() {
  return (
    <InnerShell>
      <AboutPage />
    </InnerShell>
  );
}
