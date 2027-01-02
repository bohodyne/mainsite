"use client";

import { useState } from "react";
import styles from "./poetical.module.css";

// linksTo holds indexes into this list.
const pages = [
  {
    title: "Distributed systems",
    about: "A topic page: a short introduction and the open questions.",
    linksTo: [3, 7],
  },
  {
    title: "Martech",
    about: "A topic page: a short introduction and the open questions.",
    linksTo: [7],
  },
  {
    title: "AI",
    about: "A topic page: a short introduction and the open questions.",
    linksTo: [4, 5],
  },
  {
    title: "Why our data infrastructure does not work",
    about: "What fails in practice, and why it is rarely said openly.",
    linksTo: [0, 2],
  },
  {
    title: "Empathy for a workforce adjusting to AI",
    about: "What people need from leaders while their work changes.",
    linksTo: [2, 5],
  },
  {
    title: "Taking charge of the change",
    about: "How a champion inside a company leads the shift to AI.",
    linksTo: [2, 4],
  },
  {
    title: "Why we say no vendor pitches and still go to the dinner",
    about:
      "People say no vendor pitches, yet they still show up for free sponsored lunches and dinners.",
    linksTo: [3, 1],
  },
  {
    title: "When real time is worth it",
    about: "Where faster data changes a decision, and where it does not.",
    linksTo: [0, 1],
  },
];

export function PageBrowser() {
  const [selected, setSelected] = useState(3);
  const { title, about, linksTo } = pages[selected];
  const linkedFrom = pages.flatMap((page, i) => (page.linksTo.includes(selected) ? [i] : []));

  const links = (indexes: number[]) => (
    <div className={styles.links}>
      {indexes.map((i) => (
        <button key={i} type="button" onClick={() => setSelected(i)}>
          {pages[i].title}
        </button>
      ))}
    </div>
  );

  return (
    <div className={styles.browser}>
      <nav className={styles.list} aria-label="Pages in the network">
        {pages.map((page, i) => (
          <button
            key={page.title}
            type="button"
            aria-pressed={i === selected}
            onClick={() => setSelected(i)}
          >
            {page.title}
          </button>
        ))}
      </nav>
      <article className={styles.pane} aria-live="polite">
        <h3 className="pull">{title}</h3>
        <p>{about}</p>
        <div className={styles.out}>
          <p className="muted">Links to</p>
          {links(linksTo)}
        </div>
        <div>
          <p className="muted">Linked from</p>
          {links(linkedFrom)}
        </div>
      </article>
    </div>
  );
}
