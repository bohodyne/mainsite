import styles from "./thesis.module.css";

// The source notes, in order: the first is note 1. Only the titles are links.
const references = [
  <>
    Shu Liu et al.,{" "}
    <a href="https://arxiv.org/abs/2509.00997">
      Supporting Our AI Overlords: Redesigning Data Systems to be Agent-First
    </a>{" "}
    (2025)
  </>,
  <>
    Paul A. David,{" "}
    <a href="https://www.gwern.net/doc/economics/automation/1990-david.pdf">
      The Dynamo and the Computer
    </a>{" "}
    (1990)
  </>,
  <>
    William Stanley Jevons,{" "}
    <a href="https://www.econlib.org/library/YPDBooks/Jevons/jvnCQ.html">The Coal Question</a>{" "}
    (1865)
  </>,
  <>
    CERN,{" "}
    <a href="https://home.cern/science/computing/the-birth-of-the-web/short-history-web/">
      A short history of the Web
    </a>
    ; Tim Berners-Lee,{" "}
    <a href="https://www.w3.org/History/1989/proposal.html">Information Management: A Proposal</a>{" "}
    (1989)
  </>,
  <>
    Rich Sutton,{" "}
    <a href="http://www.incompleteideas.net/IncIdeas/BitterLesson.html">The Bitter Lesson</a>{" "}
    (2019)
  </>,
  <>
    Marc Andreessen,{" "}
    <a href="https://a16z.com/why-software-is-eating-the-world/">
      Why Software Is Eating the World
    </a>{" "}
    (2011)
  </>,
  <>
    Thomas S. Kuhn,{" "}
    <a href="https://www.press.uchicago.edu/ucp/books/book/chicago/S/bo13179781.html">
      The Structure of Scientific Revolutions
    </a>{" "}
    (1962)
  </>,
  <>
    Frederick P. Brooks Jr.,{" "}
    <a href="https://www.informit.com/title/9780201835953">The Mythical Man-Month</a> (1975)
  </>,
  <>
    Alfons Kemper and Thomas Neumann,{" "}
    <a href="https://doi.org/10.1007/978-3-642-22970-1_2">One Size Fits All, Again!</a> (2011)
  </>,
  <>
    Thomas Bayes,{" "}
    <a href="https://zenodo.org/record/1432246">
      An Essay towards Solving a Problem in the Doctrine of Chances
    </a>{" "}
    (1763)
  </>,
  <>
    Ward Cunningham,{" "}
    <a href="https://c2.com/doc/oopsla92.html">The WyCash Portfolio Management System</a> (1992)
  </>,
];

/** A paragraph with its source notes beside it. `notes` are the numbers used in its text. */
export function Noted({ notes, children }: { notes: number[]; children: React.ReactNode }) {
  return (
    <div className={styles.noted}>
      <p>{children}</p>
      <div className={styles.notes}>
        {notes.map((n) => (
          <p key={n}>
            <sup>{n}</sup> {references[n - 1]}
          </p>
        ))}
      </div>
    </div>
  );
}
