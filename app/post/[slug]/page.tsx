import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerShell } from "../../_components/inner/shell";
import { PostPage } from "../../_components/post-page";
import { postBodies, postHref } from "../../post-content";
import { JsonLd, postGraph } from "../../structured-data";

export function generateStaticParams() {
  return postBodies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/post/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = postBodies.find((p) => p.slug === slug);
  if (!post) return {};
  const description = post.metaDescription ?? post.excerpt;
  return {
    // A post's own search title is used in full, without the "| Lyric Performance Group" suffix.
    title: post.metaTitle ? { absolute: post.metaTitle } : post.title,
    description,
    keywords: post.keyword ? [post.keyword] : undefined,
    alternates: { canonical: postHref(post.slug) },
    // Replaces the layout's openGraph as a whole, so the site name is repeated here.
    openGraph: {
      type: "article",
      siteName: "Lyric Performance Group",
      locale: "en_US",
      title: post.title,
      description,
      publishedTime: post.date,
      images: [post.image ?? "/images/hero.jpg"],
    },
  };
}

export default async function Page({ params }: PageProps<"/post/[slug]">) {
  const { slug } = await params;
  const i = postBodies.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  // the next two posts, wrapping round to the start
  const next = [1, 2].map((k) => postBodies[(i + k) % postBodies.length]);
  return (
    <InnerShell>
      <JsonLd data={postGraph(postBodies[i])} />
      <PostPage post={postBodies[i]} next={next} />
    </InnerShell>
  );
}
