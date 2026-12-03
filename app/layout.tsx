import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

// One family for everything. Its width axis gives the condensed headlines.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "Lyric Performance Group | Frontline 360",
  description:
    "On-site leadership training for the supervisors, leads and managers who run the work in manufacturing plants.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The page's inline script marks <html> as loading before hydration.
    <html lang="en" className={`${archivo.variable} antialiased`} suppressHydrationWarning>
      <body className="font-sans">{children}</body>
    </html>
  );
}
