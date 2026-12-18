import type { Metadata } from "next";
import { SponsorSpotlight } from "@/components/Sponsors";
import { PageHero } from "@/components/ui";
import { trainingTimes } from "@/lib/club";
export const metadata: Metadata = { title: "Trainingstijden" };
const days = ["Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag"];
export default function Page() {
  const used = days.filter((d) => trainingTimes.some((t) => t.day === d));
  return (
    <>
      <PageHero eyebrow="Weekschema" title="Trainings" gold="tijden" lead="Elke training volgt de Fitstarz Training DNA Method™: techniek, snelheid en fysieke weerbaarheid in één sessie. Wees 15 minuten voor aanvang aanwezig." />
      <section className="section">
        <div className="container grid grid-4">
          {used.map((d) => (
            <div key={d} className="card">
              <h3 className="gold">{d}</h3>
              <ul className="session-list">
                {trainingTimes.filter((t) => t.day === d).map((t) => (
                  <li key={t.team}><strong>{t.team}</strong><span>{t.time}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <div className="container spotlight-wrap"><SponsorSpotlight seed="trainingstijden" /></div>
    </>
  );
}
