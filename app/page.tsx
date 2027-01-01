import Image from "next/image";
import bdLogo from "./bd-logo.svg";
import blueprint from "./blueprint.webp";
import ring from "./raybow-brahma.svg";
import { Thesis } from "./thesis";

export default function Page() {
  return (
    <>
      <section className="hero">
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
          <a className="read-link" href="#thesis">
            <span>Read the thesis</span>
            <svg viewBox="0 0 12 16" aria-hidden="true">
              <path d="M6 1v14M1 10l5 5 5-5" />
            </svg>
          </a>
        </div>
      </section>

      <main id="thesis" className="thesis">
        <Thesis />
        <div className="blueprint">
          <Image src={blueprint} alt="" sizes="(max-width: 1080px) 100vw, 80vw" />
        </div>
      </main>

      <footer className="footer">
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
      </footer>
    </>
  );
}
