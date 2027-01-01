import Image from "next/image";
import Link from "next/link";
import wordmark from "../brand/bd-wordmark.svg";
import wordmarkLight from "../brand/bd-wordmark-light.svg";

const pages = [
  { href: "/infinyty", name: "Infinyty" },
  { href: "/poetical", name: "Pœtical" },
  { href: "/thesis", name: "Thesis" },
  { href: "/principia", name: "Principia" },
  { href: "/join", name: "Join" },
];

export function SiteNav({ current }: { current?: string }) {
  return (
    <nav className="nav" aria-label="Main">
      {pages.map(({ href, name }) => (
        <Link key={href} href={href} aria-current={href === current ? "page" : undefined}>
          {name}
        </Link>
      ))}
    </nav>
  );
}

/** The header of every page but Home, which has the menu inside its hero. */
export function SiteHeader({ current, light = false }: { current?: string; light?: boolean }) {
  return (
    <header className="top">
      <Link href="/" aria-label="Bohemian Dynamics, home">
        <Image src={light ? wordmarkLight : wordmark} alt="bd." preload unoptimized />
      </Link>
      <SiteNav current={current} />
    </header>
  );
}
