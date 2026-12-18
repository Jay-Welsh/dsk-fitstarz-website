import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { teams, trainingTimes, teamLinks } from "@/lib/club";
import { SponsorSpotlight } from "@/components/Sponsors";
import { MatchList, StandTable } from "@/components/Matches";
import { findSportlinkTeam, getProgramma, getUitslagen, getStand } from "@/lib/sportlink";

export const revalidate = 900;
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

  // Live KNVB-gegevens (null zonder Sportlink-koppeling of als het team niet gevonden wordt)
  let live: { programma: Awaited<ReturnType<typeof getProgramma>> & object; uitslagen: Awaited<ReturnType<typeof getUitslagen>> & object; stands: { poulecode: string; competitie: string; rows: Awaited<ReturnType<typeof getStand>> & object }[] } | null = null;
  const slTeams = await findSportlinkTeam(team);
  if (slTeams && slTeams.length > 0) {
    const code = slTeams[0].teamcode;
    const [programma, uitslagen] = await Promise.all([getProgramma({ teamcode: code }), getUitslagen({ teamcode: code })]);
    const stands = (await Promise.all(
      slTeams.filter((t) => t.poulecode).map(async (t) => ({ poulecode: t.poulecode, competitie: t.competitie, rows: await getStand(t.poulecode) })),
    )).filter((x): x is { poulecode: string; competitie: string; rows: NonNullable<typeof x.rows> } => x.rows !== null);
    if (programma && uitslagen) live = { programma, uitslagen, stands };
  }

  return (
    <>
      <PageHero eyebrow={team.category} title={team.name}>
        <p className="muted">Trainer: {team.trainer ?? "[NAAM TRAINER]"}</p>
      </PageHero>
      {live ? (
        <section className="section">
          <div className="container">
            <div className="grid grid-2" style={{ alignItems: "start" }}>
              <div>
                <h2>Programma</h2>
                <MatchList matches={live.programma} kind="programma" empty="Geen wedstrijden gepland." />
              </div>
              <div>
                <h2>Uitslagen</h2>
                <MatchList matches={live.uitslagen} kind="uitslagen" empty="Nog geen uitslagen." />
              </div>
            </div>
            {live.stands.map((st) => (
              <div key={st.poulecode} style={{ marginTop: 48 }}>
                <h2>Stand <span className="gold">{st.competitie}</span></h2>
                <StandTable rows={st.rows} />
              </div>
            ))}
            <SponsorSpotlight seed={team.slug} label={`Sponsor van ${team.name}`} />
          </div>
        </section>
      ) : (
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
      )}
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
