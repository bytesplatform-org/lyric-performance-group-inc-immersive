import type { Metadata } from "next";
import { InnerShell } from "../_components/inner/shell";
import { LegalPage } from "../_components/legal-page";
import { accessibility } from "../legal-content";

export const metadata: Metadata = {
  // Full title: skips the "| Lyric Performance Group" suffix to stay under 60 characters.
  title: { absolute: "Accessibility Statement | Lyric Performance Group" },
  description:
    "Our commitment to a website that works for everyone: the WCAG 2.2 AA standard we follow, known limitations and how to report an accessibility barrier.",
  keywords: ["Lyric Performance Group accessibility"],
  alternates: { canonical: "/accessibility-statement" },
};

export default function Page() {
  return (
    <InnerShell>
      <LegalPage doc={accessibility} />
    </InnerShell>
  );
}
