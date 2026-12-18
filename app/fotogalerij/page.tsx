import type { Metadata } from "next";
import { SponsorSpotlight } from "@/components/Sponsors";
import { PageHero } from "@/components/ui";
import Gallery from "@/components/Gallery";
import { liveData } from "@/lib/club";
import photos from "@/lib/gallery.json";

export const metadata: Metadata = { title: "Fotogalerij" };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Beelden" title="Foto" gold="galerij" lead="Wedstrijden, trainingen en clubmomenten van DSK Fitstarz." />
      <section className="section">
        <div className="container">
          {photos.length > 0 ? (
            <Gallery photos={photos} />
          ) : (
            <div className="card gold-edge">
              <h3>Foto&apos;s worden overgezet</h3>
              <p className="muted">Tot die tijd staan de foto&apos;s op de huidige site.</p>
              <div className="btn-row" style={{ marginTop: 16 }}>
                <a className="btn" href={liveData.fotogalerij} target="_blank" rel="noopener noreferrer">Bekijk op hvvdsk.nl</a>
              </div>
            </div>
          )}
        </div>
      </section>
      <div className="container spotlight-wrap"><SponsorSpotlight seed="fotogalerij" /></div>
    </>
  );
}
