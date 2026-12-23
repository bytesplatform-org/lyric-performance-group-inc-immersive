import type { Metadata } from "next";
import { DeckplatePage } from "../_components/deckplate-page";
import { InnerShell } from "../_components/inner/shell";
import { JsonLd, breadcrumb } from "../structured-data";

export const metadata: Metadata = {
  // Full title: skips the "| Lyric Performance Group" suffix to stay under 60 characters.
  title: { absolute: "Leadership Development Program | The Deckplate System" },
  description:
    "The Deckplate System is a leadership development program for manufacturers: supervisors, managers, safety and performance. Request a consultation.",
  keywords: ["leadership development program for manufacturers"],
  alternates: { canonical: "/deckplate-system" },
};

export default function Page() {
  return (
    <InnerShell>
      <JsonLd data={breadcrumb(["The Deckplate System", "/deckplate-system"])} />
      <DeckplatePage />
    </InnerShell>
  );
}
