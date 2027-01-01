import Image from "next/image";
import Link from "next/link";
import bdLogo from "../bd-logo.svg";
import { facts, legalPages } from "../site-facts";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-links">
        <div>
          <h3>Infinyty Systems</h3>
          <Link href="/infinyty">Overview</Link>
          <Link href="/infinyty#benchmarks">Benchmarks</Link>
          {facts.axiomBenchIsLive && <a href="https://axiombench.org">AxiomBench.org</a>}
        </div>
        <div>
          <h3>Pœtical Network</h3>
          <Link href="/poetical">Overview</Link>
          {facts.poeticalOneIsLive && <a href="https://poetical.one">poetical.one</a>}
        </div>
        <div>
          <h3>Company</h3>
          <Link href="/thesis">Thesis</Link>
          <Link href="/principia">Principia</Link>
          <Link href="/join">Join</Link>
        </div>
        {legalPages.length > 0 && (
          <div>
            <h3>Legal</h3>
            {legalPages.map(({ slug, title, href }) => (
              <Link key={slug} href={href}>
                {title}
              </Link>
            ))}
          </div>
        )}
        <div>
          <h3>Connect</h3>
          {facts.contactEmail && <Link href="/join#talk">Contact</Link>}
          <a href="https://x.com/bohodyne">@bohodyne</a>
        </div>
      </div>
      <div className="footer-base">
        <div className="signature">
          <div className="lockup">
            <Image src={bdLogo} alt="Bohemian Dynamics" unoptimized />
            <p>bd.</p>
          </div>
          <p className="byline">
            PRINCIPIA
            <br />
            QUINTESSENTIA
          </p>
        </div>
        <p>
          <a href="https://bd.enterprises">bd.enterprises</a> &nbsp;|&nbsp; @bohodyne
        </p>
      </div>
    </footer>
  );
}
