import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { PageTransition } from "./_components/page-transition";
import { siteUrl } from "./site";
import { JsonLd, siteGraph } from "./structured-data";

// One family for everything. Its width axis gives the condensed headlines.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Roman capitals for the footer's "Lyric" wordmark only (SIL OFL).
const constantine = localFont({
  src: "./fonts/Constantine.ttf",
  variable: "--font-constantine",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lyric Performance Group | The Deckplate System",
    template: "%s | Lyric Performance Group",
  },
  description:
    "On-site leadership training for the supervisors, leads and managers who run the work in manufacturing plants.",
  // The preview shown when a page is shared; each page's own title and description fill in the text.
  openGraph: {
    type: "website",
    siteName: "Lyric Performance Group",
    locale: "en_US",
    images: [{ url: "/images/hero.jpg", alt: "A line of workers in hard hats crossing a walkway inside a plant" }],
  },
  twitter: { card: "summary_large_image" },
  verification: {
    google: "8EPypX2fSteNja28PPF-TeHpG0SR4it3iaXcALXD2oA",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The page's inline script marks <html> as loading before hydration.
    <html lang="en" className={`${archivo.variable} ${constantine.variable} antialiased`} suppressHydrationWarning>
      <body className="font-sans">
        <JsonLd data={siteGraph} />
        {children}
        <PageTransition />
      </body>
    </html>
  );
}
