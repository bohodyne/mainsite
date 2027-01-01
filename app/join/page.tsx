import type { Metadata } from "next";
import { SiteHeader } from "../components/site-nav";
import { facts } from "../site-facts";
import styles from "./join.module.css";

export const metadata: Metadata = {
  title: "Join",
  description:
    "The distinction lies between getting things done quick vs. getting things done right.",
  alternates: { canonical: "/join" },
};

export default function Page() {
  return (
    <div className="page">
      <SiteHeader current="/join" />
      <main>
        <section className="title-section">
          <h1 className={`page-title ${styles.title}`}>
            Build one impossible infrastructure at a time.
          </h1>
        </section>

        <section className="section">
          <h2 className="heading">How we work</h2>
          <div className="prose">
            <p className="pull">
              The distinction lies between getting things done quick vs. getting things done right.
            </p>
            <p>
              Operators, engineers, editors alike — everyone loves getting things done: completing
              tasks today as fast as possible and delivering them even faster tomorrow. However,
              fast feels like winning until tomorrow collects the bill.
            </p>
            <p>
              The key is the Environment: one that supports quick experimentation and right
              craftsmanship.
            </p>
          </div>
        </section>

        {facts.roles.length > 0 && (
          <section className="section">
            <h2 className="heading">Open roles</h2>
            <ul className="rows">
              {facts.roles.map(({ title, location }) => (
                <li key={`${title}, ${location}`} className={styles.role}>
                  <span className="pull">{title}</span>
                  <span className="muted">{location}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {facts.contactEmail && (
          <section className="section" id="talk">
            <h2 className="heading">Talk to us</h2>
            <div className="prose">
              <p>
                For institutions and enterprises that want Infinyty 1, and for people who want to
                build it.
              </p>
              <p>
                <a href={`mailto:${facts.contactEmail}`}>{facts.contactEmail}</a>
              </p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
