import type { Metadata } from "next";
import { InnerShell } from "../_components/inner/shell";
import { LegalPage } from "../_components/legal-page";
import { accessibility } from "../legal-content";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "How the Lyric Performance Group website works for everyone, and how to tell us about a barrier.",
};

export default function Page() {
  return (
    <InnerShell>
      <LegalPage doc={accessibility} />
    </InnerShell>
  );
}
