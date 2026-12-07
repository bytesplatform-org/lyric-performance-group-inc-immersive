import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/* An arrow pointing up and to the right. */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Two arrows: on hover the first leaves through the corner and the second arrives. */
export function ArrowSwap({ className = "" }: { className?: string }) {
  return (
    <span className={`arrow-swap ${className}`} aria-hidden>
      <Arrow />
      <Arrow />
    </span>
  );
}

/* Four-pointed spark used as a separator and decoration. */
export function Spark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* Eight-armed asterisk for marquee separators. */
export function Asterisk({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" />
      </g>
    </svg>
  );
}

/* A clipboard with a tick: work assigned and checked off on the shift. */
export function Clipboard({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 4H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" />
        <rect x="9" y="2.5" width="6" height="3.5" rx="1" />
        <path d="m8.5 13.5 2.5 2.5 4.5-5" />
      </g>
    </svg>
  );
}

/* An email address that can only wrap after the "@", never mid-word. */
export function EmailText({ email }: { email: string }) {
  const [user, domain] = email.split("@");
  return (
    <>
      {user}@<wbr />
      {domain}
    </>
  );
}

/* A word or phrase set in a pill. The background is scaled in by the reveal. */
export function Mark({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={`mark ${dark ? "is-dark" : ""}`}>
      <span className="mark-bg" data-mark aria-hidden />
      {children}
    </span>
  );
}

type ButtonProps = {
  href: string;
  children: string;
  tone?: "gold" | "light" | "dark" | "ghost" | "outline";
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "children" | "className">;

/* The pill button: label that rolls on hover, arrow in a circle. */
export function Button({ href, children, tone = "gold", className = "", ...rest }: ButtonProps) {
  const toneClass = tone === "gold" ? "" : `btn-${tone}`;
  const external = href.startsWith("tel:") || href.startsWith("mailto:");
  const inner = (
    <>
      <span className="btn-label" data-text={children}>
        <span>{children}</span>
      </span>
      <span className="btn-dot">
        <ArrowSwap className="size-4" />
      </span>
    </>
  );
  if (external) {
    return (
      <a href={href} className={`btn ${toneClass} ${className}`} data-magnetic>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={`btn ${toneClass} ${className}`} data-magnetic {...rest}>
      {inner}
    </Link>
  );
}

/* A circle of text that turns slowly around an arrow. */
export function CircleBadge({
  text,
  href,
  label,
  className = "",
}: {
  text: string;
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className={`group relative grid size-36 place-items-center rounded-full ${className}`}
      data-magnetic
    >
      <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 size-full" aria-hidden>
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current text-[15.5px] font-semibold tracking-[0.18em] uppercase">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <span className="grid size-16 place-items-center rounded-full bg-gold text-ink transition-transform duration-500 ease-(--ease-back) group-hover:scale-110 group-hover:rotate-45">
        <Arrow className="size-6 rotate-90" />
      </span>
    </a>
  );
}

/* The full logo (no tagline) on a white panel, since the artwork is navy and grey
   and there is no light version for dark backgrounds yet. Cropped from the
   tagline version; swap in Steven's own no-tagline file when it arrives. */
export function Logo() {
  return (
    <Link href="/" className="inline-block rounded-[24px] bg-white px-6 py-5 transition-transform duration-500 ease-(--ease-back) hover:-rotate-2">
      <Image
        src="/images/logo/lyric-logo.png"
        alt="Lyric Performance Group"
        width={1084}
        height={910}
        sizes="160px"
        className="h-auto w-[150px]"
      />
    </Link>
  );
}
