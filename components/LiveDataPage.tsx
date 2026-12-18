import { PageHero } from "@/components/ui";
import { SponsorSpotlight } from "@/components/Sponsors";
import { MatchList } from "@/components/Matches";
import type { Match } from "@/lib/sportlink";

type Props = {
  eyebrow: string; title: string; gold: string; lead: string; source: string;
  kind: "programma" | "uitslagen" | "afgelastingen";
  matches: Match[] | null; empty: string;
};

export default function LiveDataPage({ eyebrow, title, gold, lead, source, kind, matches, empty }: Props) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} gold={gold} lead={lead} />
      <section className="section">
        <div className="container">
          {matches ? (
            <>
              <MatchList matches={matches} kind={kind} empty={empty} />
              <p className="muted small" style={{ marginTop: 24 }}>Bron: KNVB / Sportlink · wordt elke 15 minuten bijgewerkt.</p>
            </>
          ) : (
            <div className="card gold-edge">
              <h3>Koppeling volgt</h3>
              <p className="muted">Deze gegevens komen straks automatisch uit de KNVB-data. Tot die tijd vind je ze op de huidige clubsite.</p>
              <div className="btn-row" style={{ marginTop: 16 }}>
                <a className="btn" href={source} target="_blank" rel="noopener noreferrer">Bekijk op hvvdsk.nl</a>
              </div>
            </div>
          )}
          <SponsorSpotlight seed={title + gold} />
        </div>
      </section>
    </>
  );
}
