import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerShell } from "../../_components/inner/shell";
import { PostPage } from "../../_components/post-page";
import { postBodies, postHref } from "../../post-content";

export function generateStaticParams() {
  return postBodies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/post/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = postBodies.find((p) => p.slug === slug);
  if (!post) return {};
  const excerpt = post.excerpt;
  return {
    // A post's own search title is used in full, without the "| Lyric Performance Group" suffix.
    title: post.metaTitle ? { absolute: post.metaTitle } : post.title,
    description: excerpt,
    keywords: post.keyword ? [post.keyword] : undefined,
    alternates: { canonical: postHref(post.slug) },
    openGraph: { type: "article", title: post.title, description: excerpt, images: post.image ? [post.image] : undefined },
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
      <PostPage post={postBodies[i]} next={next} />
    </InnerShell>
  );
}
