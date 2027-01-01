import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import infinytyRings from "./brand/infinyty-rings.svg";
import infinytyTagline from "./brand/infinyty-tagline.svg";
import infinytyWordmark from "./brand/infinyty-wordmark.svg";
import poeticalCircles from "./brand/poetical-circles.svg";
import poeticalTagline from "./brand/poetical-tagline.svg";
import poeticalWordmark from "./brand/poetical-wordmark.svg";
import { ArrowLink } from "./components/arrow-link";
import { AxiomBenchLink } from "./components/axiombench-link";
import { SiteNav } from "./components/site-nav";
import styles from "./home.module.css";
import ring from "./raybow-brahma.svg";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Page() {
  return (
    <div className="page">
      <header className="hero">
        <div className="hero-nav">
          <SiteNav />
        </div>
        <div className="ringbox">
          <Image className="ring" src={ring} alt="Raybow Brahmā" preload unoptimized />
        </div>
        <p className="ring-label">Raybow Brahmā</p>
        <div className="intro">
          <h1 className="wordmark">
            Bohemian
            <br />
            <span>Dynamics.</span>
          </h1>
          <p className="open">
            Open Source
            <br />
            Open Weights
            <br />
            Open Frontiers
          </p>
          <ArrowLink href="/thesis">Read the thesis</ArrowLink>
        </div>
      </header>

      <main>
        <section className={`section ${styles.first}`}>
          <p className="muted">What we do</p>
          <div className="prose">
            <p className="pull">
              We research, engineer, and forward-deploy sovereign-grade, frontier infrastructure for
              mission-critical institutions and data-driven enterprises.
            </p>
            <p>
              Every serious attempt to run autonomous AI at scale hits the same wall: the ground
              beneath it was designed for occasional human questions, not relentless machine motion.
            </p>
          </div>
        </section>

        <section className={styles.panels} aria-label="What we build">
          <Link href="/infinyty" className={styles.infinyty}>
            <Image className={styles.wordmark} src={infinytyWordmark} alt="Infinyty Systems" unoptimized />
            <Image className={styles.figure} src={infinytyRings} alt="" unoptimized />
            <Image
              className={styles.tagline}
              src={infinytyTagline}
              alt="beyond frontier thinking machines"
              unoptimized
            />
            <p>
              Frontier signal systems. Dataware working in symphony, bridging commodity compute to
              autonomous execution without splitting the data substrate from AI context.
            </p>
            <p>Powered by our agent π.</p>
            <span>See Infinyty Systems</span>
          </Link>
          <Link href="/poetical" className={styles.poetical}>
            <Image className={styles.wordmark} src={poeticalWordmark} alt="Pœtical Network" unoptimized />
            <Image className={styles.figure} src={poeticalCircles} alt="" unoptimized />
            <Image
              className={styles.tagline}
              src={poeticalTagline}
              alt="across frontier golden shadows"
              unoptimized
            />
            <p>
              A dedicated network for the people leading the change from within: executives and
              architects in the world’s most demanding technological environments.
            </p>
            <p>Powered by our agent µ.</p>
            <span>See Pœtical Network</span>
          </Link>
        </section>

        <section className="section">
          <h2 className="heading">Infrastructure first</h2>
          <p className="prose">
            We don’t build application wrappers or research models. We build one impossible
            infrastructure at a time.
          </p>
        </section>
        <section className={`section ${styles.near}`}>
          <h2 className="heading">Built for machine motion</h2>
          <p className="prose">
            For three decades, data engines were built for human patience. In 2026, that era has
            reached a physical limit. Software is evolving into autonomous AI systems that operate
            at machine speed.
          </p>
        </section>
        <section className={`section ${styles.near}`}>
          <h2 className="heading">Measured in the open</h2>
          <div className="prose">
            <p>
              To date, we know of no benchmark that runs SQL, PGQ and OWL queries together. So we’re
              publishing <AxiomBenchLink>AxiomBench</AxiomBenchLink>: an open benchmark designed for
              applied AI and ML models, built to run against us too.
            </p>
          </div>
        </section>
        <section className={`section ${styles.near}`}>
          <h2 className="heading">Systems and people, in tandem</h2>
          <p className="prose">
            We approach technical architecture and human leadership in tandem, treating both as
            essential problems to be solved with rigor and honesty.
          </p>
        </section>

        {/* Old links to /#thesis land here. */}
        <section className="section" id="thesis">
          <h2 className="heading">From Principia</h2>
          <div className={styles.writing}>
            <p className="pull">
              <Link href="/thesis">The Bitter Truth of Frontier Infrastructure</Link>
            </p>
            <p className="muted">rānā, founder</p>
            <ArrowLink href="/principia">All writing</ArrowLink>
          </div>
        </section>
      </main>
    </div>
  );
}
