import type { Metadata } from "next";
import { InnerShell } from "../_components/inner/shell";
import { LegalPage } from "../_components/legal-page";
import { privacy } from "../legal-content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Lyric Performance Group handles information when you visit this website or get in touch.",
};

export default function Page() {
  return (
    <InnerShell>
      <LegalPage doc={privacy} />
    </InnerShell>
  );
}
