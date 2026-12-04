import { contact } from "./content";

/*
 * The three legal pages. Written for this site as it is built: no analytics,
 * no cookies, no tracking, and a contact form that opens the visitor's own
 * email app rather than sending anything to a server. Revisit these if any
 * of that changes.
 */

/** A paragraph, or a list when it's an array. */
export type Block = string | string[];

export type LegalDoc = {
  slug: string;
  title: string;
  /** the part of the title set in a pill */
  mark: string;
  intro: string;
  updated: string;
  /** three plain-language points for the summary card */
  short: string[];
  sections: { id: string; heading: string; body: Block[] }[];
};

const updated = "December 4, 2026";
const company = "Lyric Performance Group, Inc.";

export const privacy: LegalDoc = {
  slug: "/privacy-policy",
  title: "Privacy",
  mark: "Policy",
  intro: `How ${company} handles information when you visit this website or get in touch with us.`,
  updated,
  short: [
    "No analytics, advertising or tracking cookies on this site.",
    "The contact form opens your own email app. Nothing is stored here.",
    "We never sell or rent your information.",
  ],
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      body: [
        `${company} (“Lyric Performance Group”, “we”, “us”) is a Wisconsin-based operational leadership and business performance advisory firm. This policy covers this website and the information you share with us through it.`,
      ],
    },
    {
      id: "what-we-collect",
      heading: "What we collect",
      body: [
        "We only collect what you choose to send us. When you email us, call us or use the inquiry form, we receive the details you include, such as:",
        ["Your name, company and job title", "Your email address and phone number", "What you’d like to talk about, and anything else you write in your message"],
        "The inquiry form does not send anything to our servers. It opens a pre-filled message in your own email app, and nothing is sent until you press send there.",
      ],
    },
    {
      id: "visiting",
      heading: "When you visit the site",
      body: [
        "This site does not use analytics, advertising pixels, tracking cookies or any other tool that follows you around the web. Its typeface is served from this site, not from a third party.",
        "Like any website, the company that hosts it may keep standard server logs, such as your IP address, browser type and the pages requested, for a short time to keep the site secure and running. We don’t use these logs to identify you.",
      ],
    },
    {
      id: "how-we-use",
      heading: "How we use your information",
      body: [
        "We use what you send us to:",
        ["Reply to your inquiry and arrange a conversation", "Prepare and deliver programs or services you ask for", "Keep normal business records of our correspondence"],
        "We don’t add you to a mailing list unless you ask us to, and we don’t use your information for automated decision-making.",
      ],
    },
    {
      id: "sharing",
      heading: "Who we share it with",
      body: [
        "We do not sell, rent or trade your personal information. We share it only:",
        [
          "With providers that help us run the business, such as our email and hosting providers, who may handle it only on our behalf",
          "When the law requires it, or to protect our rights or someone’s safety",
          "With your permission",
        ],
      ],
    },
    {
      id: "keeping",
      heading: "How long we keep it",
      body: [
        "We keep correspondence for as long as we need it to work with you and to meet our legal and accounting obligations, then delete it. You can ask us to delete it sooner.",
      ],
    },
    {
      id: "your-choices",
      heading: "Your choices",
      body: [
        "You can ask us at any time to tell you what information we hold about you, correct it, or delete it. Depending on where you live, you may have further rights under your state’s privacy laws. Write to us at the address below and we’ll respond within 30 days.",
      ],
    },
    {
      id: "security",
      heading: "Security",
      body: [
        "We take reasonable steps to protect the information you send us. No method of sending or storing information over the internet is completely secure, so please don’t email us anything highly sensitive.",
      ],
    },
    {
      id: "children",
      heading: "Children",
      body: ["This site is meant for businesses and professionals. We don’t knowingly collect information from anyone under 16."],
    },
    {
      id: "links",
      heading: "Other websites",
      body: ["Links to other websites are provided for convenience. Their privacy practices are their own, so check their policies."],
    },
    {
      id: "changes",
      heading: "Changes to this policy",
      body: ["If we change how we handle information, we’ll update this page and the date at the top."],
    },
    {
      id: "contact",
      heading: "Contact us",
      body: [`Questions or requests about your information: email ${contact.email} or call ${contact.phone}.`],
    },
  ],
};

export const terms: LegalDoc = {
  slug: "/terms-and-conditions",
  title: "Terms &",
  mark: "Conditions",
  intro: `The terms for using this website, published by ${company}.`,
  updated,
  short: [
    "The site is for general information, not professional advice.",
    "Program content and materials belong to Lyric Performance Group.",
    "Engagements are governed by their own written agreements.",
  ],
  sections: [
    {
      id: "agreement",
      heading: "Using this site",
      body: [
        `By using this website you agree to these terms. If you don’t agree, please don’t use the site. ${company} may update these terms at any time by posting a new version here.`,
      ],
    },
    {
      id: "information",
      heading: "Information, not advice",
      body: [
        "Everything on this site, including articles and program descriptions, is general information about our services and approach. It isn’t professional, legal, financial or safety advice for your situation, and reading it doesn’t create a client relationship.",
        "Program details such as session counts, schedules and formats describe our usual design and can be tailored for each client.",
      ],
    },
    {
      id: "engagements",
      heading: "Programs and services",
      body: [
        "Any program, coaching or advisory engagement is governed by a separate written agreement between your organization and Lyric Performance Group. If that agreement conflicts with these terms, the agreement applies.",
      ],
    },
    {
      id: "ownership",
      heading: "Our content",
      body: [
        "The text, design, graphics, program names, curricula and other materials on this site belong to Lyric Performance Group or its licensors and are protected by copyright and trademark law. Frontline 360™ and Leadership at the Point of Execution™ are trademarks of Lyric Performance Group.",
        "You may view and print pages for your own use in considering our services. You may not copy, republish, sell or build training materials from them without our written permission.",
      ],
    },
    {
      id: "acceptable-use",
      heading: "Acceptable use",
      body: [
        "Please don’t:",
        ["Use the site in a way that breaks the law or harms anyone", "Try to disrupt the site or get into parts of it you aren’t meant to", "Scrape or copy its content at scale"],
      ],
    },
    {
      id: "links",
      heading: "Links to other sites",
      body: ["We aren’t responsible for the content or practices of websites we link to."],
    },
    {
      id: "disclaimer",
      heading: "No warranties",
      body: [
        "The site is provided “as is”. We work to keep it accurate and available but don’t promise that it is complete, current or free of errors, or that it will always be available.",
      ],
    },
    {
      id: "liability",
      heading: "Limitation of liability",
      body: [
        "To the extent the law allows, Lyric Performance Group isn’t liable for any indirect, incidental or consequential loss arising from your use of this site or reliance on its content.",
      ],
    },
    {
      id: "law",
      heading: "Governing law",
      body: ["These terms are governed by the laws of the State of Wisconsin, and any dispute will be heard in the courts of Wisconsin."],
    },
    {
      id: "contact",
      heading: "Contact us",
      body: [`Questions about these terms: email ${contact.email} or call ${contact.phone}.`],
    },
  ],
};

export const accessibility: LegalDoc = {
  slug: "/accessibility-statement",
  title: "Accessibility",
  mark: "Statement",
  intro: "We want everyone to be able to use this website, including people who use assistive technology or prefer less motion.",
  updated,
  short: [
    "We aim to meet WCAG 2.2 at level AA.",
    "Motion switches off when your device asks for reduced motion.",
    "Tell us about any barrier and we’ll fix it or get you the information another way.",
  ],
  sections: [
    {
      id: "commitment",
      heading: "Our commitment",
      body: [
        `${company} is committed to making this website usable by as many people as possible. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.`,
      ],
    },
    {
      id: "what-we-do",
      heading: "What we’ve done",
      body: [
        "This site is built so that:",
        [
          "Every page can be used with a keyboard, with a visible focus outline",
          "Headings, landmarks and lists are marked up so screen readers can navigate them",
          "Images that carry information have text descriptions, and decorative ones are hidden from screen readers",
          "Text and backgrounds are chosen for strong contrast",
          "Pages reflow on small screens and when zoomed to 200%",
          "Animation, smooth scrolling and page transitions turn off when your device is set to reduce motion",
          "Scrolling text bands are hidden from screen readers, so they aren’t read out again and again",
        ],
      ],
    },
    {
      id: "reduced-motion",
      heading: "Reducing motion",
      body: [
        "This site uses animation. To turn it off, switch on your device’s reduced-motion setting: “Reduce motion” on macOS and iOS, “Show animations” (off) on Windows, or “Remove animations” on Android. The site follows it automatically.",
      ],
    },
    {
      id: "limitations",
      heading: "Known limitations",
      body: [
        "We test as we build, but some parts may still fall short. The animated diagrams on the program pages repeat their information in text nearby. If something doesn’t work for you, please tell us.",
      ],
    },
    {
      id: "feedback",
      heading: "Feedback and help",
      body: [
        `If you run into a barrier, or need any content in another format, contact us at ${contact.email} or ${contact.phone}. Tell us the page and what happened, and we’ll aim to respond within five business days.`,
      ],
    },
    {
      id: "review",
      heading: "Keeping it up",
      body: ["We review the site’s accessibility when we add or change pages, and update this statement when we do."],
    },
  ],
};

export const legalDocs = [privacy, terms, accessibility];
