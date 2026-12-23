import type { Metadata } from "next";
import { BlogPage } from "../_components/blog-page";
import { InnerShell } from "../_components/inner/shell";
import { JsonLd, breadcrumb } from "../structured-data";

export const metadata: Metadata = {
  // Full title: skips the "| Lyric Performance Group" suffix to stay under 60 characters.
  title: { absolute: "Manufacturing Leadership Blog | Notes from the Deckplate" },
  description:
    "Practical articles on frontline leadership, plant safety and production performance for supervisors and managers at manufacturers. Read the latest posts.",
  keywords: ["manufacturing leadership blog"],
  alternates: { canonical: "/blog" },
};

export default function Page() {
  return (
    <InnerShell>
      <JsonLd data={breadcrumb(["Blog", "/blog"])} />
      <BlogPage />
    </InnerShell>
  );
}
