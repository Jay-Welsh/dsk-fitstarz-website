import { PageHero } from "@/components/ui";
import { SponsorSpotlight } from "@/components/Sponsors";

export default function LiveDataPage({ eyebrow, title, gold, lead, source }: { eyebrow: string; title: string; gold: string; lead: string; source: string }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} gold={gold} lead={lead} />
      <section className="section">
        <div className="container">
          <div className="card gold-edge">
            <h3>Koppeling volgt</h3>
            <p className="muted">
              Deze gegevens komen straks automatisch uit de KNVB-data. Tot die tijd vind je ze op de huidige clubsite.
            </p>
            <div className="btn-row" style={{ marginTop: 16 }}>
              <a className="btn" href={source} target="_blank" rel="noopener noreferrer">Bekijk op hvvdsk.nl</a>
            </div>
          </div>
          <SponsorSpotlight seed={title + gold} />
        </div>
      </section>
    </>
  );
}
