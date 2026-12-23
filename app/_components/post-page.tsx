"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useRef } from "react";
import { formatDate, type Post, type PostBlock } from "../post-content";
import { gsap, useGSAP, MQ } from "./gsap";
import { entranceDelay } from "./page-transition";
import { Photo } from "./photo";
import { useReveal } from "./reveal";
import { Cta } from "./sections";
import { Sheen } from "./sheen";
import { ArrowSwap, Button, Spark } from "./ui";

const idFor = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * One blog post: a navy header with the title and the opening paragraph,
 * the post's photo if it has one, then the text on a light sheet with a
 * contents list beside it and a reading line across the top.
 */
export function PostPage({ post, next }: { post: Post; next: Post[] }) {
  const [lede, ...body] = post.body;
  const headings = body.filter((b): b is Extract<PostBlock, { text: string }> => b.k === "h2");
  return (
    <>
      <ReadingLine />
      <Header post={post} lede={lede.k === "p" ? lede.text : ""} />
      <Body post={post} body={lede.k === "p" ? body : post.body} headings={headings.map((h) => h.text)} />
      <KeepReading posts={next} />
      <Cta shader={false} />
    </>
  );
}

/** A gold line along the top of the screen that fills as you read. */
function ReadingLine() {
  const line = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      gsap.fromTo(
        line.current,
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-post-text]", start: "top 70%", end: "bottom bottom", scrub: true } },
      );
    });
  });
  return <div ref={line} aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-gold motion-reduce:hidden" />;
}

function Header({ post, lede }: { post: Post; lede: string }) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.from("[data-meta]", { y: 20, opacity: 0, stagger: 0.08, duration: 0.8, ease: "expo.out", delay: 0.2 + entranceDelay() });
        const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-head-copy]", { yPercent: -10, opacity: 0.4, ease: "none", scrollTrigger: scrub });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative" aria-labelledby="post-title">
      <div className={`relative overflow-hidden rounded-b-[40px] bg-ink ${post.image ? "pb-40 sm:pb-56" : ""}`}>
        <Sheen />
        <div data-head-copy className="relative mx-auto max-w-[1000px] px-5 pt-36 pb-16 sm:px-8 sm:pt-44 sm:pb-24">
          <nav aria-label="Breadcrumb" data-fade>
            <ol className="eyebrow rounded-full border border-white/15 bg-white/[0.06] py-1.5 pr-4 pl-1.5 text-white/70 backdrop-blur-sm">
              <li>
                <Link href="/" className="rounded-full bg-white/10 px-3 py-1 text-white transition-colors hover:bg-gold hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden>
                <Spark className="size-2.5 text-gold" />
              </li>
              <li>
                <Link href="/blog" className="transition-colors hover:text-white">
                  Blog
                </Link>
              </li>
            </ol>
          </nav>
          <p className="mt-8 flex flex-wrap items-center gap-2 text-sm font-semibold">
            <span data-meta className="rounded-full bg-gold px-3 py-1.5 text-ink">
              {post.topic}
            </span>
            <span data-meta className="rounded-full bg-white/10 px-3 py-1.5">
              {formatDate(post.date)}
            </span>
            <span data-meta className="rounded-full bg-white/10 px-3 py-1.5">
              {post.minutes} min read
            </span>
          </p>
          <h1 id="post-title" data-split className="display mt-6 text-[clamp(2.3rem,5.4vw,5rem)]">
            {post.title}
          </h1>
          {lede && (
            <p data-fade className="mt-8 max-w-3xl text-xl leading-relaxed text-white/75 sm:text-2xl sm:leading-relaxed">
              {lede}
            </p>
          )}
          <div data-fade className="mt-10 flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-full bg-white">
              <Image src="/images/logo-mark.png" alt="" width={40} height={40} className="rounded-full" />
            </span>
            <span className="text-sm leading-tight">
              <span className="block font-semibold">Lyric Performance Group</span>
              <span className="block text-white/60">Leadership at the point of execution</span>
            </span>
          </div>
        </div>
      </div>
      {post.image && (
        <div className="relative z-10 mx-auto -mt-32 max-w-[1160px] px-3 sm:-mt-44 sm:px-6">
          <Photo
            onLoad
            src={post.image}
            alt={post.imageAlt ?? ""}
            sizes="(min-width: 1200px) 1160px, 100vw"
            className="aspect-[16/9] rounded-[32px] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)]"
          />
        </div>
      )}
    </section>
  );
}

/** Text with its **bold** and [link](/path) marks turned into elements. */
function Rich({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold)
      return (
        <strong key={i} className="font-semibold text-ink">
          {bold[1]}
        </strong>
      );
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link)
      return (
        <Link
          key={i}
          href={link[2]}
          className="font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-gold-2"
        >
          {link[1]}
        </Link>
      );
    return part;
  });
}

/** "Label: the rest" list items get their label set in bold. */
function Item({ text }: { text: string }) {
  const m = text.match(/^([^:]{2,60}):\s+([\s\S]*)$/);
  if (!m) return <>{text}</>;
  return (
    <>
      <strong className="font-semibold text-ink">{m[1]}:</strong> {m[2]}
    </>
  );
}

function Body({ post, body, headings }: { post: Post; body: PostBlock[]; headings: string[] }) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section ref={root} className="light relative bg-fog px-5 pt-20 pb-24 text-ink sm:px-8 sm:pt-28 sm:pb-32" aria-label="Article">
      <div className="mx-auto grid max-w-[1160px] gap-14 lg:grid-cols-[1fr_280px] lg:gap-20">
        <article data-post-text className="max-w-[68ch]">
          {body.map((b, i) => (
            <Fragment key={i}>
              {b.k === "h2" && (
                <h2
                  id={idFor(b.text)}
                  data-fade
                  className="wide mt-16 scroll-mt-28 text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.1] font-extrabold tracking-[-0.025em] first:mt-0"
                >
                  {b.text}
                </h2>
              )}
              {b.k === "h3" && <h3 className="mt-10 text-xl font-bold tracking-tight">{b.text}</h3>}
              {b.k === "p" && <p className="mt-5 text-lg leading-[1.75] text-navy-2"><Rich text={b.text} /></p>}
              {b.k === "ul" && (
                <ul className="mt-5 grid gap-3">
                  {b.items.map((it) => (
                    <li key={it} className="flex gap-3 text-lg leading-[1.7] text-navy-2">
                      <Spark className="mt-2.5 size-3 shrink-0 text-gold" />
                      <span>
                        {b.marked ? <Rich text={it} /> : <Item text={it} />}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {b.k === "ol" && (
                <ol className="mt-5 grid gap-3">
                  {b.items.map((it, n) => (
                    <li key={it} className="flex gap-3 text-lg leading-[1.7] text-navy-2">
                      <span aria-hidden className="w-6 shrink-0 font-bold text-ink tabular-nums">
                        {n + 1}.
                      </span>
                      <span>
                        <Rich text={it} />
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </Fragment>
          ))}

          <div className="mt-16 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-8">
            <span className="text-sm text-navy-2">Filed under</span>
            <span className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold">{post.topic}</span>
            <Link href="/blog" className="ml-auto text-sm font-semibold underline decoration-ink/25 underline-offset-4 hover:decoration-gold">
              All articles
            </Link>
          </div>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-28 grid gap-5">
            {headings.length > 1 && (
              <nav aria-label="In this article" className="rounded-[24px] bg-white p-6">
                <p className="text-sm font-semibold text-navy-2">In this article</p>
                <ol className="mt-4 grid gap-2.5">
                  {headings.map((h) => (
                    <li key={h}>
                      <a href={`#${idFor(h)}`} className="block text-[0.95rem] leading-snug transition-colors hover:text-gold-2">
                        {h}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <div className="group relative overflow-hidden rounded-[24px] bg-ink p-6 text-white">
              <span aria-hidden className="fold bg-gold" />
              <p className="wide pr-10 text-xl leading-tight font-extrabold tracking-[-0.02em]">Lead at the point of execution</p>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                The Deckplate System brings this thinking to your plant floor, in four practical programs.
              </p>
              <Button href="/deckplate-system" className="mt-5">
                See the programs
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function KeepReading({ posts }: { posts: Post[] }) {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  return (
    <section ref={root} className="light bg-fog px-5 pb-24 text-ink sm:px-8" aria-labelledby="more-title">
      <div className="mx-auto max-w-[1240px] border-t border-ink/10 pt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="more-title" data-split className="display text-[clamp(2.2rem,4.6vw,4rem)]">
            Keep reading
          </h2>
          <Link href="/blog" data-fade className="text-sm font-semibold underline decoration-ink/25 underline-offset-4 hover:decoration-gold">
            All articles
          </Link>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {posts.map((p) => (
            <li key={p.slug} data-pop>
              <Link
                href={`/post/${p.slug}`}
                className="group relative flex h-full min-h-[300px] flex-col justify-between gap-10 overflow-hidden rounded-[28px] bg-white p-7 transition-colors duration-500 hover:bg-gold sm:p-9"
              >
                <span className="flex items-center justify-between gap-4">
                  <span className="flex flex-wrap gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-fog px-3 py-1.5 transition-colors duration-500 group-hover:bg-ink group-hover:text-white">
                      {p.topic}
                    </span>
                    <span className="rounded-full bg-fog px-3 py-1.5 transition-colors duration-500 group-hover:bg-white/60">
                      {p.minutes} min read
                    </span>
                  </span>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-500 ease-(--ease-back) group-hover:scale-110 group-hover:rotate-[360deg]">
                    <ArrowSwap className="size-4" />
                  </span>
                </span>
                <span>
                  <span className="block text-[1.7rem] leading-[1.12] font-semibold tracking-[-0.03em]">{p.title}</span>
                  <span className="mt-4 line-clamp-2 block leading-relaxed text-navy-2 transition-colors duration-500 group-hover:text-ink/80">
                    {p.excerpt}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
