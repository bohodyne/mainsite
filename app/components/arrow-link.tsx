import Link from "next/link";

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className="arrow-link" href={href}>
      <span>{children}</span>
      <svg viewBox="0 0 16 12" aria-hidden="true">
        <path d="M1 6h14M10 1l5 5-5 5" />
      </svg>
    </Link>
  );
}
