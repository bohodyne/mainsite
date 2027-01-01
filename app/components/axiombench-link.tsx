import { facts } from "../site-facts";

/** Plain text until AxiomBench is live, then a link to it. */
export function AxiomBenchLink({ children }: { children: React.ReactNode }) {
  return facts.axiomBenchIsLive ? <a href="https://axiombench.org">{children}</a> : children;
}
