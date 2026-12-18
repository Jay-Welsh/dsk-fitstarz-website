import Link from "next/link";
import type { Metadata } from "next";
import { SponsorSpotlight } from "@/components/Sponsors";
import { PageHero } from "@/components/ui";
import { contributie } from "@/lib/club";
export const metadata: Metadata = { title: "Contributie" };
export default function Page() {
  return (
    <>
      <PageHero eyebrow={`Seizoen ${contributie.season}`} title="Contri" gold="butie" lead="De contributie hangt af van het geboortejaar van het lid." />
      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Geboortejaar</th><th style={{ textAlign: "right" }}>Per seizoen</th></tr></thead>
              <tbody>
                {contributie.rows.map((r) => (
                  <tr key={r.years}><td>{r.years}</td><td style={{ textAlign: "right", fontWeight: 600 }}>{r.amount}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted" style={{ marginTop: 20 }}>Vragen over betalen? Mail de <a href="mailto:penningmeester@hvvdsk.nl">penningmeester</a>.</p>
          <div className="btn-row"><Link className="btn" href="/aanmelden">Aanmelden</Link></div>
        </div>
      </section>
      <div className="container spotlight-wrap"><SponsorSpotlight seed="contributie" /></div>
    </>
  );
}
