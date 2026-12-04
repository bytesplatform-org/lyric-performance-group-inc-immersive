import type { Metadata } from "next";
import { ContactPage } from "../_components/contact-page";
import { InnerShell } from "../_components/inner/shell";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Bring frontline leadership to your team. Contact Lyric Performance Group by email, phone or the inquiry form.",
};

export default function Page() {
  return (
    <InnerShell>
      <ContactPage />
    </InnerShell>
  );
}
