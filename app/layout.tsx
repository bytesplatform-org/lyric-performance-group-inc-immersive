import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { PageTransition } from "./_components/page-transition";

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
  title: {
    default: "Lyric Performance Group | Frontline 360",
    template: "%s | Lyric Performance Group",
  },
  description:
    "On-site leadership training for the supervisors, leads and managers who run the work in manufacturing plants.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The page's inline script marks <html> as loading before hydration.
    <html lang="en" className={`${archivo.variable} ${constantine.variable} antialiased`} suppressHydrationWarning>
      <body className="font-sans">
        {children}
        <PageTransition />
      </body>
    </html>
  );
}
