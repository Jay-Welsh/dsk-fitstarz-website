import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui";
import SelectieForm from "@/components/SelectieForm";
import { SponsorSpotlight } from "@/components/Sponsors";
import { selectiedagen as sd } from "@/lib/club";

export const metadata: Metadata = {
  title: "Selectiedagen",
  description: `Selectiedagen DSK Fitstarz voor ${sd.ages}. Start ${sd.start.toLowerCase()}, ${sd.count} (${sd.countSub}). Selectie voor ${sd.forSeason}.`,
};

const facts = [
  { icon: "calendar", title: `Start ${sd.start}`, sub: "" },
  { icon: "layers", title: sd.count, sub: sd.countSub },
  { icon: "growth", title: sd.growth, sub: sd.growthSub },
  { icon: "team", title: "Selectie", sub: `voor ${sd.forSeason}` },
];

function Icon({ name }: { name: string }) {
  const p = { width: 36, height: 36, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "calendar") return <svg {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" /></svg>;
  if (name === "layers") return <svg {...p}><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></svg>;
  if (name === "growth") return <svg {...p}><path d="M4 20v-4M10 20v-8M16 20V8" /><path d="M14 4h6v6M20 4l-7 7" /></svg>;
  return <svg {...p}><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 1.8 6 5.5" /></svg>;
}

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow={`Jeugdteams · ${sd.ages}`}
        title="Selectie"
        gold="dagen"
        lead={`Wij zijn op zoek naar spelers voor onze jeugdteams van ${sd.ages}. Laat op de selectiedagen zien wat je kan, trainend volgens de Fitstarz Training DNA Method™.`}
      >
        <div className="btn-row"><a className="btn" href="#aanmelden">Direct aanmelden</a></div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="sd-facts">
            {facts.map((f) => (
              <div key={f.icon} className="sd-fact">
                <span className="gold-icon"><Icon name={f.icon} /></span>
                <strong>{f.title}</strong>
                {f.sub && <span>{f.sub}</span>}
              </div>
            ))}
          </div>

          <div className="grid grid-2" style={{ marginTop: 56, alignItems: "start" }}>
            <div>
              <h2>Zo werkt <span className="gold">het</span></h2>
              <ol className="sd-steps">
                <li><strong>Meld je aan</strong> via het formulier. Dat doet een ouder of verzorger.</li>
                <li><strong>Vier zondagen</strong> vanaf {sd.start.toLowerCase()}: trainen, testen en spelen met de trainers van DSK Fitstarz.</li>
                <li><strong>Doorgroeien:</strong> na elke selectiedag zie je of je doorgaat naar de volgende.</li>
                <li><strong>Selectie</strong> voor {sd.forSeason}: je hoort persoonlijk of je in een van onze teams komt.</li>
              </ol>
              {sd.dates.length > 0 ? (
                <div className="table-wrap" style={{ marginTop: 24 }}>
                  <table>
                    <thead><tr><th>Selectiedag</th><th>Datum</th><th>Tijd</th></tr></thead>
                    <tbody>{sd.dates.map((d) => <tr key={d.label}><td>{d.label}</td><td>{d.date}</td><td>{d.time ?? "–"}</td></tr>)}</tbody>
                  </table>
                </div>
              ) : (
                <p className="muted" style={{ marginTop: 20 }}>De precieze data en tijden volgen. Na je aanmelding krijg je ze per mail.</p>
              )}
            </div>
            <Image className="sd-poster" src="/img/selectiedagen-poster.jpg" alt={`Poster selectiedagen DSK Fitstarz, ${sd.ages}, start ${sd.start}`} width={1024} height={1536} sizes="(max-width: 860px) 100vw, 560px" />
          </div>
        </div>
      </section>

      <section id="aanmelden" className="section alt">
        <div className="container" style={{ maxWidth: 820 }}>
          <p className="eyebrow">{sd.ages} · {sd.forSeason}</p>
          <h2>Aanmelden voor de <span className="gold">selectiedagen</span></h2>
          <p className="lead" style={{ marginBottom: 28 }}>Deelname is gratis. Na je aanmelding nemen we contact met je op.</p>
          <div className="card gold-edge"><SelectieForm categories={sd.categories} /></div>
        </div>
      </section>

      <div className="container spotlight-wrap"><SponsorSpotlight seed="selectiedagen" /></div>
    </>
  );
}
