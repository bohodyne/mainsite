import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "../components/site-nav";
import { legalPages } from "../site-facts";

// /imprint and /privacy exist only while their text is in site-facts.ts.
export const dynamicParams = false;

type Props = { params: Promise<{ legal: string }> };

async function find(params: Props["params"]) {
  const { legal } = await params;
  const page = legalPages.find(({ slug }) => slug === legal);
  if (!page?.text) notFound();
  return { ...page, paragraphs: page.text.trim().split(/\n\s*\n/) };
}

export function generateStaticParams() {
  return legalPages.filter(({ text }) => text).map(({ slug }) => ({ legal: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, paragraphs, href } = await find(params);
  return { title, description: paragraphs[0], alternates: { canonical: href } };
}

export default async function Page({ params }: Props) {
  const { title, paragraphs } = await find(params);
  return (
    <div className="page">
      <SiteHeader />
      <main className="title-section">
        <h1 className="page-title">{title}</h1>
        <div className="prose legal">
          {paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </div>
      </main>
    </div>
  );
}
