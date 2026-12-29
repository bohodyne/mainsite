import type { Metadata } from "next";
import { Momo_Trust_Display, Ysabeau_Office } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const momo = Momo_Trust_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-momo",
  adjustFontFallback: false,
});

// Stands in for Optima, which only Apple devices have. Not preloaded, so
// Apple devices never download it.
const ysabeau = Ysabeau_Office({
  subsets: ["latin", "latin-ext"],
  variable: "--font-ysabeau",
  adjustFontFallback: false,
  preload: false,
});

const pagella = localFont({
  src: [
    { path: "./fonts/texgyrepagella-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/texgyrepagella-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/texgyrepagella-bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-pagella",
  adjustFontFallback: false,
  preload: false,
});

export const metadata: Metadata = {
  title: "Bohemian Dynamics",
  description:
    "We research, engineer, and forward-deploy sovereign-grade, frontier infrastructure for mission-critical institutions and data-driven enterprises.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${momo.variable} ${ysabeau.variable} ${pagella.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
