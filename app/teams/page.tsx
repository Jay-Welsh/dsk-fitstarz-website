import Link from "next/link";
import type { Metadata } from "next";
import { SponsorSpotlight } from "@/components/Sponsors";
import { teams } from "@/lib/club";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Teams" };

export default function TeamsPage() {
  const groups = [
    { id: "senioren", label: "Senioren", list: teams.filter((t) => t.category === "Senioren") },
    { id: "jeugd", label: "Jeugd", list: teams.filter((t) => t.category === "Jeugd") },
  ];
  return (
    <>
      <PageHero eyebrow="Seizoen 2026/2027" title="Onze " gold="teams" lead="Drie seniorenteams en negen jeugdteams. Kies een team voor competitie, beker en het programma." />
      {groups.map((g, i) => (
        <section key={g.id} id={g.id} className={`section${i % 2 ? " alt" : ""}`}>
          <div className="container">
            <h2>{g.label}</h2>
            <div className="grid grid-4" style={{ marginTop: 24 }}>
              {g.list.map((t) => (
                <Link key={t.slug} href={`/teams/${t.slug}`} className="card team-card">
                  <span className="pill">{t.category}</span>
                  <h3 style={{ margin: "14px 0 6px" }}>{t.name}</h3>
                  <span className="muted">Competitie · Beker · Programma →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
      <div className="container spotlight-wrap"><SponsorSpotlight seed="teams" /></div>
    </>
  );
}
