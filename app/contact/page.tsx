import type { Metadata } from "next";
import { ContactPage } from "../_components/contact-page";
import { InnerShell } from "../_components/inner/shell";
import { JsonLd, breadcrumb } from "../structured-data";

export const metadata: Metadata = {
  // Full title: skips the "| Lyric Performance Group" suffix to stay under 60 characters.
  title: { absolute: "Request a Consultation | Lyric Performance Group" },
  description:
    "Talk to a manufacturing training consultant serving Waukesha, Milwaukee and southeast Wisconsin. Call 262-212-8742 or send a consultation request.",
  keywords: ["manufacturing training consultant Milwaukee"],
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <InnerShell>
      <JsonLd data={breadcrumb(["Contact", "/contact"])} />
      <ContactPage />
    </InnerShell>
  );
}
