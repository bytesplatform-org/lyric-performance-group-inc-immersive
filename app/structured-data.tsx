import { bio, contact, fractional } from "./content";
import type { Post } from "./post-content";
import { postHref } from "./post-content";
import type { ProgramDetail } from "./program-content";
import { siteUrl } from "./site";

/*
 * schema.org data, so search engines can tell what the firm is, where it works,
 * what each program is and who wrote each article. Every fact here is also on the
 * page. No street address: Lyric travels to its clients and keeps its address private.
 */

const businessId = `${siteUrl}/#business`;
const stevenId = `${siteUrl}/about#steven`;
const abs = (path: string) => `${siteUrl}${path === "/" ? "" : path}`;

const areaServed = [
  { "@type": "AdministrativeArea", name: "Waukesha County, Wisconsin" },
  { "@type": "City", name: "Milwaukee, Wisconsin" },
];

export function JsonLd({ data }: { data: object | object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": [data].flat() });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />;
}

/** The firm and the site itself, on every page. */
export const siteGraph = [
  {
    "@type": "ProfessionalService",
    "@id": businessId,
    name: "Lyric Performance Group",
    legalName: "Lyric Performance Group, Inc.",
    url: siteUrl,
    description: "On-site leadership training for supervisors, team leads and managers at Wisconsin manufacturers.",
    telephone: "+1-262-212-8742",
    email: contact.email,
    logo: abs("/images/logo.png"),
    image: abs("/images/hero.jpg"),
    address: { "@type": "PostalAddress", addressLocality: "Pewaukee", addressRegion: "WI", addressCountry: "US" },
    areaServed,
    founder: { "@id": stevenId },
  },
  {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "Lyric Performance Group",
    url: siteUrl,
    publisher: { "@id": businessId },
  },
  {
    "@type": "Person",
    "@id": stevenId,
    name: "Steven Wieske",
    jobTitle: "Managing Principal",
    description: bio[0],
    image: abs("/images/about/steven.jpg"),
    url: abs("/about"),
    worksFor: { "@id": businessId },
  },
];

/** The trail from Home to a page, as shown in the page's breadcrumb. */
export const breadcrumb = (...trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"] as [string, string], ...trail].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: abs(path),
  })),
});

export const programGraph = (d: ProgramDetail) => [
  {
    "@type": "Service",
    name: d.program.name,
    serviceType: d.topic,
    description: d.intro,
    url: abs(d.program.href),
    image: abs(d.image),
    provider: { "@id": businessId },
    areaServed,
    audience: { "@type": "BusinessAudience", audienceType: d.audience },
  },
  breadcrumb([d.program.name, d.program.href]),
];

export const fractionalGraph = [
  {
    "@type": "Service",
    name: fractional.name,
    serviceType: "Fractional operations executive",
    description: fractional.summary,
    url: abs(fractional.href),
    provider: { "@id": businessId },
    areaServed,
  },
  breadcrumb([fractional.name, fractional.href]),
];

export const postGraph = (post: Post) => [
  {
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription ?? post.excerpt,
    datePublished: post.date,
    image: abs(post.image ?? "/images/hero.jpg"),
    mainEntityOfPage: abs(postHref(post.slug)),
    author: { "@id": businessId },
    publisher: { "@id": businessId },
  },
  breadcrumb(["Blog", "/blog"], [post.title, postHref(post.slug)]),
];
