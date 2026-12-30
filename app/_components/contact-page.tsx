"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import { contact, facts, interests } from "../content";
import { CrossRibbons } from "./cross-ribbons";
import { gsap, useGSAP, MQ } from "./gsap";
import { PageHero } from "./page-hero";
import { entranceDelay } from "./page-transition";
import { useReveal } from "./reveal";
import { ArrowSwap, CircleBadge, EmailText, Mark, Spark } from "./ui";

export function ContactPage() {
  return (
    <>
      <PageHero
        crumb="Contact"
        title={
          <>
            Talk to a Manufacturing Training Consultant in the <Mark>Milwaukee</Mark> Area
          </>
        }
        tagline="Bring deckplate leadership to your team"
        intro="Tell us about your plant, your leaders and what you want to change. Steven will get back to you by email or phone."
        aside={<Direct />}
      />
      <CrossRibbons label={`What we offer: ${interests.slice(0, 4).join(", ")}`} white={facts} gold={interests.slice(0, 4)} />
      <Inquiry />
    </>
  );
}

/** Who the inquiry reaches: Steven's card, dealt in as the page arrives, with a badge down to the form. */
function Direct() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap
          .timeline({ delay: 0.35 + entranceDelay() })
          .from("[data-direct]", { y: 120, rotate: -6, opacity: 0, duration: 1.3, ease: "expo.out" })
          .from("[data-direct-line]", { y: 20, opacity: 0, duration: 0.8, stagger: 0.08, ease: "expo.out" }, 0.4)
          .from("[data-direct-badge]", { scale: 0, rotate: -120, duration: 1.1, ease: "back.out(1.5)" }, 0.6);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative mx-auto w-full max-w-[440px] sm:mb-8 lg:mr-0">
      <div data-direct className="relative rounded-[32px] bg-white p-6 text-ink shadow-[0_40px_80px_-40px_rgb(0_0_0/0.55)] sm:p-7">
        <span className="fold bg-gold" aria-hidden />
        <div data-direct-line className="flex items-center gap-4">
          <Image
            src="/images/portrait.jpg"
            alt="Steven Wieske"
            width={402}
            height={540}
            sizes="64px"
            className="h-16 w-14 rounded-2xl object-cover"
          />
          <span>
            <span className="block text-lg font-semibold tracking-tight">Steven Wieske</span>
            <span className="text-sm text-navy-2">Managing Principal</span>
          </span>
        </div>
        <p data-direct-line className="mt-6 text-[1.05rem] leading-relaxed text-navy-2">
          Your inquiry goes straight to Steven.
        </p>
        <a
          data-direct-line
          href={contact.phoneHref}
          className="wide mt-5 block text-[2rem] leading-none font-extrabold tracking-[-0.03em] transition-colors hover:text-navy-2"
        >
          {contact.phone}
        </a>
        <a
          data-direct-line
          href={`mailto:${contact.email}`}
          className="mt-3 block text-sm font-semibold underline decoration-ink/25 underline-offset-4 hover:decoration-gold"
        >
          <EmailText email={contact.email} />
        </a>
        <div data-direct-line className="mt-6 border-t border-dashed border-ink/20 pt-5">
          <Image
            src="/images/logo/lyric-logo-tagline.png"
            alt="Lyric Performance Group"
            width={2386}
            height={1226}
            sizes="400px"
            className="h-auto w-full"
          />
        </div>
      </div>
      <div data-direct-badge className="absolute -right-8 -bottom-28 hidden text-white sm:block">
        <CircleBadge
          text="Request a consultation • On site • "
          href="#inquiry"
          label="Go to the consultation form"
          className="bg-ink/80 backdrop-blur-md"
        />
      </div>
    </div>
  );
}

const field =
  "mt-2 w-full rounded-2xl border border-ink/12 bg-mist px-4 py-3.5 text-[1rem] text-ink placeholder:text-navy-2/50 transition-colors outline-none hover:border-ink/25 focus:border-ink focus:bg-white";

function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  className?: string;
}) {
  return (
    <label className={`block text-sm font-semibold ${className}`}>
      {label}
      {required && <span className="text-navy-2"> (required)</span>}
      <input name={name} type={type} required={required} autoComplete={autoComplete} className={field} />
    </label>
  );
}

/**
 * The inquiry form. There is no server behind the site yet, so sending opens
 * the visitor's email app with the inquiry written out, addressed to Steven.
 */
function Inquiry() {
  const root = useRef<HTMLElement>(null);
  const [sent, setSent] = useState(false);
  useReveal(root);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const name = `${get("first")} ${get("last")}`.trim();
    const looking = data.getAll("interest").map(String);
    const lines = [
      `Name: ${name}`,
      `Work email: ${get("email")}`,
      get("phone") ? `Phone: ${get("phone")}` : null,
      get("company") ? `Company: ${get("company")}` : null,
      get("role") ? `Job title: ${get("role")}` : null,
      looking.length ? `Looking for: ${looking.join(", ")}` : null,
      "",
      "Goals or project:",
      get("goals"),
      get("outcome") ? `\nWhat would make this successful:\n${get("outcome")}` : null,
    ].filter((l) => l !== null);
    const subject = `Inquiry from ${name}${get("company") ? `, ${get("company")}` : ""}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  };

  return (
    <section ref={root} id="inquiry" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="inquiry-title">
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-14">
        <div className="flex flex-col gap-4 lg:sticky lg:top-28 lg:self-start">
          <a
            data-pop
            href={`mailto:${contact.email}`}
            className="spot group flex flex-col gap-8 rounded-[28px] border border-white/10 bg-coal p-6"
          >
            <span className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white/60">Email</span>
              <span className="grid size-11 place-items-center rounded-full bg-gold text-ink">
                <ArrowSwap className="size-4" />
              </span>
            </span>
            <span className="text-lg font-semibold"><EmailText email={contact.email} /></span>
          </a>
          <a
            data-pop
            href={contact.phoneHref}
            className="spot group flex flex-col gap-8 rounded-[28px] border border-white/10 bg-coal p-6"
          >
            <span className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white/60">Phone</span>
              <span className="grid size-11 place-items-center rounded-full bg-gold text-ink">
                <ArrowSwap className="size-4" />
              </span>
            </span>
            <span className="wide text-[2rem] leading-none font-extrabold tracking-[-0.03em]">{contact.phone}</span>
          </a>
          <div data-pop className="relative overflow-hidden rounded-[28px] bg-gold p-6 text-ink">
            <Spark className="spin-slower absolute -top-4 -right-4 size-20 text-ink/10" />
            <p className="text-lg leading-snug font-semibold">
              Based in Pewaukee, serving manufacturers in Waukesha County, Lake Country and the Milwaukee area. Every program is delivered on site, at your plant.
            </p>
          </div>
        </div>

        <div data-fade className="light rounded-[32px] bg-white p-6 text-ink sm:p-10">
          {sent ? (
            <div className="flex min-h-[420px] flex-col items-start justify-center gap-6" role="status">
              <span className="grid size-16 place-items-center rounded-full bg-gold">
                <Spark className="size-7 text-ink" />
              </span>
              <h2 className="display text-[clamp(2rem,4vw,3.2rem)]">Your email is ready to send</h2>
              <p className="max-w-lg text-lg leading-relaxed text-navy-2">
                Your email app should have opened with the inquiry filled in. Send it from there. If nothing opened,
                write to{" "}
                <a href={`mailto:${contact.email}`} className="font-semibold text-ink underline underline-offset-4">
                  <EmailText email={contact.email} />
                </a>{" "}
                or call {contact.phone}.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="rounded-full border border-ink/15 px-5 py-3 font-semibold transition-colors hover:bg-ink hover:text-white"
              >
                Back to the form
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
              <h2 id="inquiry-title" className="text-[1.75rem] leading-tight font-semibold tracking-[-0.03em] sm:col-span-2">
                Request a consultation
              </h2>
              <Field label="First name" name="first" required autoComplete="given-name" />
              <Field label="Last name" name="last" required autoComplete="family-name" />
              <Field label="Work email" name="email" type="email" required autoComplete="email" />
              <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
              <Field label="Company or organization" name="company" autoComplete="organization" />
              <Field label="Job title or role" name="role" autoComplete="organization-title" />

              <fieldset className="sm:col-span-2">
                <legend className="text-sm font-semibold">What are you looking for?</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {interests.map((item) => (
                    <label key={item} className="cursor-pointer">
                      <input type="checkbox" name="interest" value={item} className="peer sr-only" />
                      <span className="flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 text-[0.95rem] font-medium transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy hover:border-ink/40">
                        <Spark className="size-3 text-gold" />
                        {item}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="block text-sm font-semibold sm:col-span-2">
                Tell us about your goals or project<span className="text-navy-2"> (required)</span>
                <textarea name="goals" required rows={5} className={`${field} resize-y`} />
              </label>
              <label className="block text-sm font-semibold sm:col-span-2">
                What outcome would make this successful?
                <textarea name="outcome" rows={3} className={`${field} resize-y`} />
              </label>

              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-sm text-sm leading-relaxed text-navy-2">
                  Sending opens your email app with this inquiry written out. Have files to share? Attach them there.
                </p>
                <button type="submit" className="btn self-start sm:self-auto" data-magnetic>
                  <span className="btn-label" data-text="Request a consultation">
                    <span>Request a consultation</span>
                  </span>
                  <span className="btn-dot">
                    <ArrowSwap className="size-4" />
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
