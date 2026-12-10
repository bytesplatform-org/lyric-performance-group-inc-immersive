import type { Metadata } from "next";
import { InnerShell } from "../_components/inner/shell";
import { LegalPage } from "../_components/legal-page";
import { terms } from "../legal-content";

export const metadata: Metadata = {
  // Full title: skips the "| Lyric Performance Group" suffix to stay under 60 characters.
  title: { absolute: "Terms & Conditions | Lyric Performance Group" },
  description:
    "The terms for using the Lyric Performance Group website, covering our content, acceptable use, links to other sites, warranties and limits of liability.",
  keywords: ["Lyric Performance Group terms and conditions"],
  alternates: { canonical: "/terms-and-conditions" },
};

export default function Page() {
  return (
    <InnerShell>
      <LegalPage doc={terms} />
    </InnerShell>
  );
}
