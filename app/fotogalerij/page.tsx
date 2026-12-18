import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { liveData } from "@/lib/club";
export const metadata: Metadata = { title: "Fotogalerij" };
export default function Page() {
  return (
    <>
      <PageHero eyebrow="Beelden" title="Foto" gold="galerij" lead="Wedstrijden, trainingen en clubmomenten van DSK Fitstarz." />
      <section className="section">
        <div className="container">
          <div className="card gold-edge">
            <h3>Albums worden overgezet</h3>
            <p className="muted">Zet de albums in <code>public/img/galerij/</code>, dan verschijnen ze hier. Tot die tijd staan de foto&apos;s op de huidige site.</p>
            <div className="btn-row" style={{ marginTop: 16 }}>
              <a className="btn" href={liveData.fotogalerij} target="_blank" rel="noopener noreferrer">Bekijk op hvvdsk.nl</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
