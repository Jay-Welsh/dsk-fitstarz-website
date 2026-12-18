import Link from "next/link";
import type { Metadata } from "next";
import { SponsorSpotlight } from "@/components/Sponsors";
import { PageHero } from "@/components/ui";
import { huisregels } from "@/lib/club";
export const metadata: Metadata = { title: "Huisregels" };
export default function Page() {
  return (
    <>
      <PageHero eyebrow="Samen een club" title="Huis" gold="regels" lead="Tien afspraken waardoor iedereen zich welkom voelt op ons sportpark." />
      <section className="section">
        <div className="container grid grid-2">
          {huisregels.map((r, i) => (
            <div key={i} className="card rule">
              <span className="num gold">{String(i + 1).padStart(2, "0")}</span>
              <p style={{ margin: 0, fontSize: 17 }}>{r}</p>
            </div>
          ))}
        </div>
        <div className="container"><p className="muted" style={{ marginTop: 28 }}>Lees ook de <Link href="/bestanden">gedragscode en het statuut normen en waarden</Link>.</p></div>
      </section>
      <div className="container spotlight-wrap"><SponsorSpotlight seed="huisregels" /></div>
    </>
  );
}
