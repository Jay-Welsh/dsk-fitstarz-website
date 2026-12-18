import Link from "next/link";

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
