import Link from "next/link";
import { sponsors } from "@/lib/club";

export function PageHero({ eyebrow, title, gold, lead, children }: { eyebrow: string; title: string; gold?: string; lead?: string; children?: React.ReactNode }) {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}{gold && <span className="gold">{gold}</span>}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

export function SponsorGrid() {
  return (
    <div className="sponsor-grid">
      {sponsors.map((s) => (
        <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a>
      ))}
    </div>
  );
}

export function CtaBand({ title, lead, href, label }: { title: string; lead: string; href: string; label: string }) {
  return (
    <section className="section cta-band">
      <div className="container">
        <h2>{title}</h2>
        <p className="lead">{lead}</p>
        <div className="btn-row"><Link className="btn" href={href}>{label}</Link></div>
      </div>
    </section>
  );
}
