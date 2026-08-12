import type { Metadata } from "next";
import { Source_Serif_4, Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Source_Serif_4({
  weight: ["300", "400", "500", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Bricolage_Grotesque({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const body = Source_Serif_4({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Martinez Plumbing — Merced's 5-Star Plumber",
  description:
    "Carlos Martinez and his crew have earned a perfect 5.0 across 25 reviews in Merced. CSLB #1040552 · C-36 · Active. BBB A+. BuildZoom top 13% of California. Written estimate before we start, receipt when we finish.",
  metadataBase: new URL("https://martinez-plumbing.growlocalvisibility.com"),
  openGraph: {
    title: "Martinez Plumbing — Merced's 5-Star Plumber",
    description:
      "Perfect 5.0 across 25 reviews. CSLB #1040552 active. BBB A+. BuildZoom top 13% of California. Merced and Merced County.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${body.variable} ${mono.variable} antialiased`}
    >
      <body className="paper-grain">{children}</body>
    </html>
  );
}
