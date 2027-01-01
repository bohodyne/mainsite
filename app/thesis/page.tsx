import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import blueprint from "../blueprint.webp";
import { AxiomBenchLink } from "../components/axiombench-link";
import { SiteHeader } from "../components/site-nav";
import styles from "./thesis.module.css";

export const metadata: Metadata = {
  title: "The Bitter Truth of Frontier Infrastructure",
  description:
    "The mission of Bohemian Dynamics is to build frontier infrastructure that unlocks autonomous intelligence for the abundance of humanity.",
  alternates: { canonical: "/thesis" },
};

export default function Page() {
  return (
    <div className="page">
      <SiteHeader current="/thesis" />
      <main className={styles.thesis}>
        <div className={styles.blueprint}>
          <Image src={blueprint} alt="" sizes="(max-width: 820px) 100vw, 52vw" />
        </div>
        <header className={styles.title}>
          <h1>
            <span>The Bitter Truth</span> <span>of Frontier</span> <span>Infrastructure</span>
          </h1>
        </header>
        <div className={styles.read}>
          <nav className={styles.rail} aria-label="Sections">
            <a href="#introduction">Introduction</a>
            <a href="#frontier-eras">The Architecture of Frontier Eras</a>
            <a href="#right-side-up">Seeing Reality Right Side Up</a>
            <a href="#living-truth">From Static Records to Living Truth</a>
            <a href="#speed-and-craftsmanship">Built for Speed and Craftsmanship</a>
          </nav>
          <article>
            <section id="introduction">
              <p className={`pull ${styles.mission}`}>
                The mission of Bohemian Dynamics is to build frontier infrastructure that unlocks
                autonomous intelligence for the abundance of humanity.
              </p>
              <p>
                Artificial intelligence can reason, create, and solve problems faster every day, yet
                the ground beneath it was built for human patience. Every query, batch job, and
                workflow still assumes a person sits at the end of it—willing to wait seconds, inspect
                a screen, and decide tomorrow. That friction is more than a technical bottleneck; it
                is a tax on human potential. When intelligence spends its lifetime waiting on slow
                plumbing, breakthroughs in medicine, science, energy, and daily life arrive years
                later than they should.
              </p>
              <p>
                Most infrastructure in use today forces institutions to fracture their world into
                slow, disconnected systems—one place for live action and another for overnight
                reflection. Knowledge gets frozen in yesterday’s reports while the real world keeps
                moving. Unlocking true abundance requires a unified substrate that moves at machine
                velocity so human ambition is never held back by the ground beneath it. That is the
                ground we are laying.
              </p>
              <p>We lay it through four commitments:</p>
              <ul className={styles.list}>
                <li>
                  We unify live action and real-time understanding, so autonomous systems can sense,
                  decide, and act in the moment—from life-saving clinical care to resilient global
                  logistics.
                </li>
                <li>
                  We build infrastructure for living truth, allowing knowledge to evolve continuously
                  with every new signal rather than locking decisions inside static snapshots.
                </li>
                <li>
                  We empower tiny teams to solve civilizational problems, stripping away the heavy
                  operational weight that once required massive organizations just to begin.
                </li>
                <li>
                  We champion open source, open weights, and open frontiers, ensuring the foundational
                  rails of the autonomous era remain transparent, sovereign, and accessible to all of
                  humanity.
                </li>
              </ul>
              <p>
                We believe the bitter truth of frontier infrastructure is simple: the breakthroughs
                that reshape civilization never run on the plumbing of the world they replace. The
                rest of this thesis explains why, and what has to be built instead.
              </p>
            </section>
            <section id="frontier-eras">
              <h2 className="heading">The Architecture of Frontier Eras</h2>
              <p>
                Humanity has marched across frontiers for thousands of years—from the Bronze Age to
                the Iron Age, through golden eras, and straight into the Industrial Revolution.
              </p>
              <p>
                Roughly 300 years ago, the steam engine ignited that industrial leap by turning
                coal—long burned only for heat—into the engine of modern civilization. Later, the
                automobile revolution transformed thick black sludge from the ground into oil, fueling
                global mobility. Each of these frontier breakthroughs did more than generate
                exponential wealth; it dismantled old orders, carrying humanity from empire-states to
                nation-states.
              </p>
              <div className={styles.noted}>
                <p>
                  Nearly 40 years ago, in 1990, the web server<sup>1</sup> became the steam engine of
                  our era. It sparked the information revolution by turning idle copper telephone
                  wires—once built only to wait for human voices—into high-bandwidth conduits for
                  bytes. And just as the automobile followed steam, the launch of ChatGPT ignited the
                  autonomous revolution. AI researchers tasted the Bitter Lesson<sup>2</sup>: deep
                  learning, long dismissed as impractical and compute-hungry, suddenly unlocked
                  intelligence simply by scaling onto larger GPUs.
                </p>
                <div className={styles.notes}>
                  <p>
                    <sup>1</sup> CERN,{" "}
                    <a href="https://home.cern/science/computing/the-birth-of-the-web/short-history-web/">
                      A short history of the Web
                    </a>
                  </p>
                  <p>
                    <sup>2</sup> Rich Sutton,{" "}
                    <a href="http://www.incompleteideas.net/IncIdeas/BitterLesson.html">The Bitter
                    Lesson</a> (2019)
                  </p>
                </div>
              </div>
              <p>
                Now, we stand at the next frontier. Just as software once ate the material world, AI
                is eating software itself. Yet while compute has scaled to unprecedented heights, the
                data substrate beneath it remains trapped in the era of human patience—built for
                copper-wire thinking rather than autonomous execution at machine speed.
              </p>
              <p className={`pull ${styles.closing}`}>
                What was once the frontier is now legacy, while what was once fiction is today’s
                frontier.
              </p>
            </section>
            <section id="right-side-up">
              <h2 className="heading">Seeing Reality Right Side Up</h2>
              <blockquote>
                <p lang="sa-Latn">
                  adharmaṁ dharmam iti yā manyate tamasā-vṛtā,
                  <br />
                  sarvārthān viparītānśh cha buddhiḥ sā pārtha tāmasī.
                </p>
                <p>
                  That intellect which is enveloped in darkness, imagining the wrong to be the right,
                  and which perceives all things in a perverted, upside-down light, is blinded from
                  the truth.
                </p>
                <footer className="muted">— Bhagavad-Gītā, Chapter 18, Verse 32</footer>
              </blockquote>
              <p>
                When an industry is blinded by the habits of an outgoing era, it mistakes the wrong
                path for the right one—treating surface-level patches as foundational progress while
                viewing reality upside down.
              </p>
              <p>
                Today, that upside-down thinking appears everywhere in artificial intelligence.
                Billions pour into training larger models while the ground beneath them remains
                fractured, slow, and bound to human clock speed. The industry bolts vector search onto
                databases designed decades ago for occasional human clicks, and wonders why autonomous
                agents stall out waiting on plumbing.
              </p>
              <p>
                True breakthroughs do not come from bloated teams patching old paradigms. They are
                forged by tiny, relentless teams of one or two people pouring deep conviction into
                what others dismiss as impossible.
              </p>
              <p>Bohemian Dynamics was founded on a singular conviction.</p>
              <p className={`pull ${styles.conviction}`}>
                Frontier infrastructure is the primary vector to advance autonomous intelligence and
                unlock exponential abundance for the global economy.
              </p>
              <p>
                We do not build thin application wrappers, nor do we chase fleeting model
                leaderboards. We build one impossible infrastructure at a time—engineering sovereignty
                that bridges raw compute directly to autonomous execution.
              </p>
            </section>
            <section id="living-truth">
              <h2 className="heading">From Static Records to Living Truth</h2>
              <p>
                Every era of computing has required a new engine to carry the weight of its ambition:
              </p>
              <ul className={styles.list}>
                <li>
                  In the 1990s, transactional engines ran commerce at the pace of early internet
                  clicks.
                </li>
                <li>
                  In the 2010s, analytical warehouses compiled reports at the pace of human analysts.
                </li>
                <li>
                  In the early 2020s, specialized feature pipelines prepared historical data to train
                  static models.
                </li>
                <li>
                  From 2026 onward, On-Line Intelligence Processing—OLIP—will power autonomous systems
                  operating at machine clock speed.
                </li>
              </ul>
              <p>
                For three decades, every database was built for human patience. When autonomous agents
                reason across long horizons, that foundation collapses. Splitting live operations from
                analytical reflection creates fatal delays—turning intelligence into a spectator
                waiting on stale pipelines.
              </p>
              <p className={`pull ${styles.aside}`}>Truth in an autonomous world is never frozen.</p>
              <p>
                Like a Bayesian system updating its beliefs as new evidence arrives, living truth
                evolves continuously with every signal.
              </p>
              <p>
                You cannot achieve machine velocity by stapling vector indexes onto engines from
                another era. Every extra hop, lock, and index rebuild taxes the intelligence running
                above it. True autonomy demands a single, unified substrate where operational state
                and real-time reasoning move together as one—and <AxiomBenchLink>open, honest
                benchmarks</AxiomBenchLink> to prove it.
              </p>
            </section>
            <section id="speed-and-craftsmanship">
              <h2 className="heading">Built for Speed and Craftsmanship</h2>
              <p>
                Live media desks at Quintype and Bloomberg Quint taught us the first part of this
                craft: delivering under market-open pressure. Later, building experimentation and
                intelligence platforms across Gojek Tokopedia and HelloFresh taught us the rest.
              </p>
              <p>
                Everyone building products—from editors to systems engineers—loves shipping fast today
                and faster tomorrow. Yet raw velocity turns into debt when shortcuts come due. The
                real divide lies between getting things done quick and getting things done right.
              </p>
              <p>
                Closing that gap depends on the Environment—a working culture that pairs rapid testing
                with uncompromising engineering standards. In that setting, complex challenges
                steadily converge toward optimal solutions.
              </p>
              <p className={`pull ${styles.aside}`}>
                Infrastructure is the single highest-leverage way to create that environment for
                getting things done quick and right.
              </p>
              <p>
                At Bohemian Dynamics, we are laying the open, sovereign rails for an era that moves at
                machine clock speed. The next frontier will not be won by patching the past—it will be
                built from the ground up.
              </p>
              <p className={`pull ${styles.join}`}>
                <Link href="/join">Join us at the frontier.</Link>
              </p>
            </section>
          </article>
        </div>
      </main>
    </div>
  );
}
