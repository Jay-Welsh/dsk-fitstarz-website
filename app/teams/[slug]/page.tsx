import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { teams, trainingTimes, teamLinks } from "@/lib/club";
import { SponsorSpotlight } from "@/components/Sponsors";
import { PageHero } from "@/components/ui";

export function generateStaticParams() {
  return teams.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const team = teams.find((t) => t.slug === slug);
  return { title: team?.name ?? "Team" };
}

export default async function TeamPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const team = teams.find((t) => t.slug === slug);
  if (!team) notFound();
  const sessions = trainingTimes.filter((s) => s.team === team.name);

  return (
    <>
      <PageHero eyebrow={team.category} title={team.name}>
        <p className="muted">Trainer: {team.trainer ?? "[NAAM TRAINER]"}</p>
      </PageHero>
      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {teamLinks(team).map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="card team-card">
                <h3>{l.label}</h3>
                <span className="muted">Stand en wedstrijden (via hvvdsk.nl tot de KNVB-koppeling live is) →</span>
              </a>
            ))}
          </div>
          <SponsorSpotlight seed={team.slug} label={`Sponsor van ${team.name}`} />
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <h2>Trainingen</h2>
          {sessions.length ? (
            <div className="table-wrap" style={{ marginTop: 24 }}>
              <table>
                <thead><tr><th>Dag</th><th>Tijd</th></tr></thead>
                <tbody>{sessions.map((s) => <tr key={s.day}><td>{s.day}</td><td>{s.time}</td></tr>)}</tbody>
              </table>
            </div>
          ) : (
            <p className="muted">Trainingstijden voor dit team volgen. Bekijk het <Link href="/trainingstijden">volledige schema</Link>.</p>
          )}
        </div>
      </section>
    </>
  );
}
