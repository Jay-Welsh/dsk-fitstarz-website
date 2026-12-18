import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { SponsorSpotlight } from "@/components/Sponsors";
import { faq } from "@/lib/club";

export const metadata: Metadata = {
  title: "Veelgestelde vragen",
  description: "Antwoorden op veelgestelde vragen over DSK Fitstarz: lid worden, contributie, trainingen, selectiedagen en contact.",
};

/** Zet [tekst](link) om in links; interne links via next/link. */
function Rich({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0, m: RegExpExecArray | null, i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const [, label, href] = m;
    parts.push(
      href.startsWith("/") ? <Link key={i++} href={href}>{label}</Link>
        : <a key={i++} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{label}</a>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export default function Page() {
  const cats = [...new Set(faq.map((f) => f.cat))];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
  };
  return (
    <>
      <PageHero eyebrow="Hulp nodig?" title="Veelgestelde " gold="vragen" lead="Snel antwoord op de meest gestelde vragen. Staat jouw vraag er niet tussen? Neem gerust contact met ons op." />
      <section className="section">
        <div className="container faq-wrap">
          <nav className="faq-cats" aria-label="Onderwerpen">
            {cats.map((c) => <a key={c} href={`#${c.toLowerCase().replace(/[^a-z]+/g, "-")}`} className="pill">{c}</a>)}
          </nav>
          {cats.map((c) => (
            <div key={c} id={c.toLowerCase().replace(/[^a-z]+/g, "-")} className="faq-group">
              <h2 className="faq-cat">{c}</h2>
              {faq.filter((f) => f.cat === c).map((f) => (
                <details key={f.q} className="faq-item">
                  <summary>{f.q}</summary>
                  <p><Rich text={f.a} /></p>
                </details>
              ))}
            </div>
          ))}
          <div className="card gold-edge faq-more">
            <h3>Staat je vraag er niet bij?</h3>
            <p className="muted" style={{ margin: "0 0 16px" }}>Op de contactpagina vind je per onderwerp het juiste e-mailadres.</p>
            <Link className="btn" href="/contact">Naar contact</Link>
          </div>
        </div>
      </section>
      <div className="container spotlight-wrap"><SponsorSpotlight seed="faq" /></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
