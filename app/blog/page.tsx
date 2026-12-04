import type { Metadata } from "next";
import { BlogPage } from "../_components/blog-page";
import { InnerShell } from "../_components/inner/shell";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles on frontline leadership, safety and efficiency in manufacturing from Lyric Performance Group.",
};

export default function Page() {
  return (
    <InnerShell>
      <BlogPage />
    </InnerShell>
  );
}
