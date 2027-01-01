import type { Metadata } from "next";
import Image from "next/image";
import circles from "../brand/poetical-circles.svg";
import tagline from "../brand/poetical-tagline.svg";
import wordmark from "../brand/poetical-wordmark.svg";
import { ArrowLink } from "../components/arrow-link";
import { SiteHeader } from "../components/site-nav";
import { facts } from "../site-facts";
import { PageBrowser } from "./page-browser";
import styles from "./poetical.module.css";

export const metadata: Metadata = {
  title: "Pœtical Network",
  description:
    "A dedicated network for the people doing the work: executives and architects in the world’s most demanding technological environments.",
  alternates: { canonical: "/poetical" },
};

export default function Page() {
  return (
    <div className="page brand brand-poetical">
      <SiteHeader current="/poetical" light />
      <main>
        <section className="poster">
          <h1>
            <Image className={styles.wordmark} src={wordmark} alt="Pœtical Network" preload unoptimized />
          </h1>
          <Image
            className={styles.circles}
            src={circles}
            alt="Two sets of concentric circles, overlapping"
            preload
            unoptimized
          />
          <Image
            className={styles.tagline}
            src={tagline}
            alt="across frontier golden shadows"
            loading="eager"
            unoptimized
          />
        </section>

        <section className="section">
          <h2 className="heading">AI will transform every industry</h2>
          <div className="prose">
            <p className="pull">
              Leading that transformation from within is the most important organizational challenge
              of our time.
            </p>
            <p>
              A dedicated network for the people doing the work: executives and architects in the
              world’s most demanding technological environments.
            </p>
            <p className="muted">Powered by our agent µ.</p>
            {facts.poeticalOneIsLive && (
              <ArrowLink href="https://poetical.one">Visit poetical.one</ArrowLink>
            )}
          </div>
        </section>

        <section className="section">
          <h2 className="heading">The questions that kept surfacing</h2>
          <div className={`prose ${styles.surfacing}`}>
            <p>
              It began as one-on-one calls. Across every conversation, the same critical questions
              kept surfacing—subjects that are taboo at work and buried online.
            </p>
            <ul className={styles.questions}>
              <li className="pull">Why does our data infrastructure fail?</li>
              <li className="pull">How do we lead with empathy while teams adapt to AI?</li>
              <li className="pull">How do people take charge of the change?</li>
            </ul>
          </div>
        </section>

        <section className={`section-wide ${styles.network}`}>
          <div className={styles.lead}>
            <h2 className="heading">One page leads to the next</h2>
            <p>A network of linked pages across distributed systems, martech, AI, and more.</p>
          </div>
          <PageBrowser />
        </section>

        <section className="section">
          <h2 className="heading">How it stays worth reading</h2>
          <div className="prose">
            <p className="pull">No noise, no vendor pitches, and no distraction.</p>
            <p>
              Members write by invitation only, keeping the signal absolute. Once the first
              foundational pages exist, anyone can read them.
            </p>
          </div>
        </section>

        {facts.muDoes && facts.muNever && (
          <section className="section">
            <p className="glyph" aria-hidden="true">
              µ
            </p>
            <div className="prose agent">
              <h2 className="heading">Meet µ, the agent in the network</h2>
              <p>{facts.muDoes}</p>
              <p>{facts.muNever}</p>
            </div>
          </section>
        )}

        <section className="section">
          <h2 className="heading">Now is the time. Reach out.</h2>
          <div className="prose">
            <p>
              If you are leading this change inside your organization, we want to hear from you.
            </p>
            <p>
              <a href="mailto:connect@poetical.network">connect@poetical.network</a>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
