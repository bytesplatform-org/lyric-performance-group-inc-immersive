import type { Metadata } from "next";
import { InnerShell } from "../_components/inner/shell";
import { LegalPage } from "../_components/legal-page";
import { terms } from "../legal-content";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms for using the Lyric Performance Group website.",
};

export default function Page() {
  return (
    <InnerShell>
      <LegalPage doc={terms} />
    </InnerShell>
  );
}
