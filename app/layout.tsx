import type { Metadata } from "next";
import {
  Be_Vietnam_Pro,
  Cormorant_Garamond,
  Literata,
  Momo_Trust_Display,
  Newsreader,
} from "next/font/google";
import localFont from "next/font/local";
import { SiteFooter } from "./components/site-footer";
import "./globals.css";

const momo = Momo_Trust_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-momo",
  adjustFontFallback: false,
});

// The hero, menu, headings, notes and footer.
const beVietnam = Be_Vietnam_Pro({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-be-vietnam",
  adjustFontFallback: false,
});

// The reading text.
const literata = Literata({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-literata",
  adjustFontFallback: false,
});

// Stands in for Literata.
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

// Only for the big title and the Sanskrit verse on the thesis page.
const cormorant = Cormorant_Garamond({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cormorant",
  adjustFontFallback: false,
  preload: false,
});

// Only for the headings on the two product pages.
const newsreader = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  adjustFontFallback: false,
  preload: false,
});

const fonts = [momo, beVietnam, literata, pagella, cormorant, newsreader];

export const metadata: Metadata = {
  metadataBase: new URL("https://bd.enterprises"),
  title: "Bohemian Dynamics",
  description:
    "We research, engineer, and forward-deploy sovereign-grade, frontier infrastructure for mission-critical institutions and data-driven enterprises.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={fonts.map((font) => font.variable).join(" ")}
    >
      <body>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
