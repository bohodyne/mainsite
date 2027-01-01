import type { Metadata } from "next";
import Image from "next/image";
import rings from "../brand/infinyty-rings.svg";
import tagline from "../brand/infinyty-tagline.svg";
import wordmark from "../brand/infinyty-wordmark.svg";
import { ArrowLink } from "../components/arrow-link";
import { AxiomBenchLink } from "../components/axiombench-link";
import { SiteHeader } from "../components/site-nav";
import { facts } from "../site-facts";
import styles from "./infinyty.module.css";

export const metadata: Metadata = {
  title: "Infinyty Systems",
  description:
    "Bridging commodity compute to autonomous execution, without splitting the data substrate from AI context.",
  alternates: { canonical: "/infinyty" },
};

const benchmarks = [
  {
    engine: "Google AlloyDB",
    kind: "PostgreSQL-based, enterprise OLTP",
    result: "10x faster",
    detail: "with JOB-Complex joins",
    unlocks: "Milliseconds/sub-milliseconds mission-critical queries",
  },
  {
    engine: "Amazon Aurora",
    kind: "Distributed SQL, cloud OLTP",
    result: "25x faster",
    detail: "session/window queries",
    unlocks: "Live, high-concurrency operational execution",
  },
  {
    engine: "Snowflake",
    kind: "Cloud OLAP",
    result: "35x faster",
    detail: "session/window queries",
    unlocks: "Real-time analytical joins without ETL delay",
  },
];

export default function Page() {
  return (
    <div className="page brand brand-infinyty">
      <SiteHeader current="/infinyty" light />
      <main>
        <section className="poster">
          <h1>
            <Image className={styles.wordmark} src={wordmark} alt="Infinyty Systems" preload unoptimized />
          </h1>
          <Image className={styles.rings} src={rings} alt="Two interlocked rings" preload unoptimized />
          <Image
            className={styles.tagline}
            src={tagline}
            alt="beyond frontier thinking machines"
            loading="eager"
            unoptimized
          />
        </section>

        <section className="section">
          <h2 className="heading">Frontier signal systems</h2>
          <div className="prose">
            <p className="pull">
              Bridging commodity compute to autonomous execution, without splitting the data
              substrate from AI context.
            </p>
            <p className="muted">Powered by our agent π.</p>
            {facts.contactEmail && <ArrowLink href="/join#talk">Talk to us</ArrowLink>}
          </div>
        </section>

        <section className="section">
          <h2 className="heading">Today we ship Infinyty 1</h2>
          <div className="prose">
            <p className="pull">Infinyty 1 is dataware systems working in symphony.</p>
            <p>
              At Bohemian Dynamics we built Infinyty 1, the world’s first data engine that’s OLIP
              compliant.
            </p>
            <p>
              During the dotcom era, search engines enabled online commerce at internet scale. Then,
              during the app store era, social networks enabled social influencing at the scale of
              global attention. Now, in the AI era, signal systems are enabling living truth at
              machine velocity.
            </p>
          </div>
        </section>

        <section className={`section-wide ${styles.substrate}`}>
          <h2 className="heading">One data substrate</h2>
          <p className="muted">Traditional infrastructure splits the stack</p>
          <div className={`${styles.flow} ${styles.split}`}>
            <span className={styles.cell}>Live operations</span>
            <span className={styles.hop}>hop</span>
            <span className={styles.cell}>Analytics</span>
            <span className={styles.hop}>hop</span>
            <span className={styles.cell}>ML features</span>
            <span className={styles.hop}>hop</span>
            <span className={styles.cell}>AI context</span>
          </div>
          <p className={`muted ${styles.whole}`}>Infinyty 1 keeps it whole</p>
          <div className={`${styles.flow} ${styles.one}`}>
            <span className={styles.cell}>Live operations</span>
            <span className={styles.cell}>Analytics</span>
            <span className={styles.cell}>ML features</span>
            <span className={styles.cell}>AI context</span>
          </div>
          <p className={styles.after}>
            Stretch multi-agent reasoning across long horizons, and the old floor gives way—write
            amplification, lock contention, serialization drag—until intelligence spends its
            lifetime waiting on plumbing.
          </p>
        </section>

        <section className={`section-wide ${styles.history}`}>
          <h2 className="heading">From OLTP to OLIP</h2>
          <div className={styles.eras}>
            <div>
              <p className="muted">1990s</p>
              <h3 className="pull">OLTP</h3>
              <p>Transactions at the pace of the internet. Oracle 8i, PostgreSQL, MySQL.</p>
            </div>
            <div>
              <p className="muted">2010s</p>
              <h3 className="pull">OLAP</h3>
              <p>Reports at the pace of analysts. ClickHouse, Snowflake, Databricks.</p>
            </div>
            <div>
              <p className="muted">2020s</p>
              <h3 className="pull">Feature stores</h3>
              <p>Faster training of machine learning models. Feast, Hopsworks.</p>
            </div>
            <div>
              <p className="muted">From 2026</p>
              <h3 className="pull">OLIP</h3>
              <p>
                On-Line Intelligence Processing: autonomous AI at machine clock speed. Infinyty 1.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="benchmarks">
          <h2 className="heading" id="benchmarks-title">
            Benchmarks
          </h2>
          <div className={styles.benchmarks}>
            <p>
              To date, we know of no benchmark that runs SQL, PGQ and OWL queries together. So we
              benchmarked our data engine against commodity proxies on modern ClickBench workloads
              extended with complex relational joins (
              <a href="https://arxiv.org/abs/2507.07471">JOB-Complex</a>), where we beat AlloyDB by
              10x. All 43 ClickBench queries are in the data room.
            </p>
            {/* On phones the table scrolls inside this box; tabIndex lets the keyboard scroll it. */}
            <div className={styles.scroll} role="region" aria-labelledby="benchmarks-title" tabIndex={0}>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Engine</th>
                    <th scope="col">Infinyty 1</th>
                    <th scope="col">Measured on</th>
                    <th scope="col">What it unlocks</th>
                  </tr>
                </thead>
                <tbody>
                  {benchmarks.map(({ engine, kind, result, detail, unlocks }) => (
                    <tr key={engine}>
                      <th scope="row">
                        {engine}
                        <br />
                        <span className="muted">{kind}</span>
                      </th>
                      <td>
                        <span className="pull">{result}</span>
                      </td>
                      <td>
                        ClickBench subset
                        <br />
                        <span className="muted">{detail}</span>
                      </td>
                      <td>{unlocks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Because proxies distort results, we’re publishing{" "}
              <AxiomBenchLink>AxiomBench</AxiomBenchLink>—an open benchmark designed for applied AI
              and ML models, built to run against us too.
            </p>
          </div>
        </section>

        {facts.piDoes && facts.piTakes && (
          <section className="section">
            <p className="glyph" aria-hidden="true">
              π
            </p>
            <div className="prose agent">
              <h2 className="heading">Meet π, the agent inside</h2>
              <p>{facts.piDoes}</p>
              <p>{facts.piTakes}</p>
            </div>
          </section>
        )}

        {facts.contactEmail && (
          <section className="section">
            <h2 className="heading">Deploy with us</h2>
            <div className="prose">
              <p className="pull">
                We forward-deploy. Tell us where your stack makes intelligence wait.
              </p>
              <ArrowLink href="/join#talk">Talk to us</ArrowLink>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
