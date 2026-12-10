import type { Metadata } from "next";
import { InnerShell } from "../_components/inner/shell";
import { LegalPage } from "../_components/legal-page";
import { privacy } from "../legal-content";

export const metadata: Metadata = {
  // Full title: skips the "| Lyric Performance Group" suffix to stay under 60 characters.
  title: { absolute: "Privacy Policy | Lyric Performance Group" },
  description:
    "How Lyric Performance Group collects, uses, shares and protects your information when you visit our website or send us a consultation request.",
  keywords: ["Lyric Performance Group privacy policy"],
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return (
    <InnerShell>
      <LegalPage doc={privacy} />
    </InnerShell>
  );
}
