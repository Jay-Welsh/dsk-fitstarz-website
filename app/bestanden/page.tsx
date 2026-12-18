import type { Metadata } from "next";
import { SponsorSpotlight } from "@/components/Sponsors";
import { PageHero } from "@/components/ui";
import { bestanden } from "@/lib/club";
export const metadata: Metadata = { title: "Bestanden" };
export default function Page() {
  return (
    <>
      <PageHero eyebrow="Downloads" title="Best" gold="anden" lead="Officiële documenten van de vereniging." />
      <section className="section">
        <div className="container grid grid-3">
          {bestanden.map((b) => (
            <a key={b.href} href={b.href} target="_blank" rel="noopener noreferrer" className="card file-card">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M12 12v6M9 15l3 3 3-3" /></svg>
              <h3 style={{ margin: "16px 0 4px" }}>{b.title}</h3>
              <span className="muted">PDF · downloaden</span>
            </a>
          ))}
        </div>
      </section>
      <div className="container spotlight-wrap"><SponsorSpotlight seed="bestanden" /></div>
    </>
  );
}
