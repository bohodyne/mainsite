import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components/site-nav";
import { facts } from "../site-facts";
import styles from "./principia.module.css";

export const metadata: Metadata = {
  title: "Principia",
  description: "First principles, written down by the people building.",
  alternates: { canonical: "/principia" },
};

// Newest first.
const writing = [
  {
    href: "/thesis",
    title: "The Bitter Truth of Frontier Infrastructure",
    author: "rānā",
    date: facts.thesisDate,
  },
];

export default function Page() {
  return (
    <div className="page">
      <SiteHeader current="/principia" />
      <main className="title-section">
        <h1 className="page-title">Principia</h1>
        <p className={`pull ${styles.lead}`}>First principles, written down by the people building.</p>
        <ul className="rows">
          {writing.map(({ href, title, author, date }, i) => (
            <li key={href} className={styles.entry}>
              <span className="muted pull">{writing.length - i}</span>
              <div>
                <h2 className="pull">
                  <Link href={href}>{title}</Link>
                </h2>
                <p className="muted">{date ? `${author}, ${date}` : author}</p>
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
