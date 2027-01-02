// Facts only rānā can give. While one is null, false or an empty list, the parts
// that need it are left out of the HTML. AGENTS.md lists what each one switches on.

type SiteFacts = {
  /** "Talk to us" on Join and Infinyty, "Deploy with us", "Contact" in the footer */
  contactEmail: string | null;
  /** "Open roles" on Join */
  roles: { title: string; location: string }[];
  /** Next to the thesis on Principia, as it should be read */
  thesisDate: string | null;
  /** The text (a blank line starts a new paragraph), or the address of a page */
  imprint: string | null;
  privacy: string | null;
  /** "Meet π" on Infinyty needs both, one sentence each */
  piDoes: string | null;
  piTakes: string | null;
  /** "Meet µ" on Pœtical needs both, one sentence each */
  muDoes: string | null;
  muNever: string | null;
  /** The links to axiombench.org */
  axiomBenchIsLive: boolean;
  /** The links to poetical.one */
  poeticalOneIsLive: boolean;
};

export const facts: SiteFacts = {
  contactEmail: null,
  roles: [],
  thesisDate: null,
  imprint: null,
  privacy: null,
  piDoes: null,
  piTakes: null,
  muDoes: null,
  muNever: null,
  axiomBenchIsLive: false,
  poeticalOneIsLive: true, // checked on 2027-01-01
};

const isAddress = (value: string) => /^(https?:\/\/|\/)\S+$/.test(value);

type LegalPage = { slug: string; title: string; href: string; text: string | null };

function legalPage(slug: string, title: string, value: string | null): LegalPage[] {
  if (value === null) return [];
  return isAddress(value)
    ? [{ slug, title, href: value, text: null }]
    : [{ slug, title, href: `/${slug}`, text: value }];
}

/** The legal facts that are filled in. Those given as text get their own page. */
export const legalPages: LegalPage[] = [
  ...legalPage("imprint", "Imprint", facts.imprint),
  ...legalPage("privacy", "Privacy", facts.privacy),
];
