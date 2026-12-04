import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerShell } from "../../_components/inner/shell";
import { PostPage } from "../../_components/post-page";
import { allPosts } from "../../content";
import { postBodies } from "../../post-content";

export function generateStaticParams() {
  return postBodies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/post/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = postBodies.find((p) => p.slug === slug);
  if (!post) return {};
  const excerpt = allPosts.find((p) => p.slug === slug)?.excerpt;
  return {
    title: post.title,
    description: excerpt,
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
