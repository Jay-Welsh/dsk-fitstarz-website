import Link from "next/link";
import { formatDate, groupByDate, siteTeamFor, type Match, type StandRow } from "@/lib/sportlink";

const isDsk = (name: string) => /\bdsk\b/i.test(name);

function TeamName({ name }: { name: string }) {
  const t = isDsk(name) ? siteTeamFor(name) : undefined;
  const cls = isDsk(name) ? "m-team own" : "m-team";
  return t ? <Link href={`/teams/${t.slug}`} className={cls}>{name}</Link> : <span className={cls}>{name}</span>;
}

export function MatchList({ matches, kind, empty }: { matches: Match[]; kind: "programma" | "uitslagen" | "afgelastingen"; empty: string }) {
  if (matches.length === 0) return <p className="muted card">{empty}</p>;
  return (
    <div className="match-days">
      {groupByDate(matches).map(([date, list]) => (
        <section key={date} className="match-day">
          <h3 className="match-date">{formatDate(date)}</h3>
          <ul className={`match-list ${kind}`}>
            {list.map((m, i) => (
              <li key={m.code || i} className="match">
                {kind !== "uitslagen" && <span className="m-time">{m.time}</span>}
                <span className="m-teams">
                  <TeamName name={m.home} />
                  <span className={kind === "uitslagen" ? "m-score" : "m-vs"}>{kind === "uitslagen" ? m.score || "–" : "–"}</span>
                  <TeamName name={m.away} />
                </span>
                <span className="m-meta">
                  {kind === "afgelastingen" ? <span className="pill pill-warn">{m.status || "Afgelast"}</span> : [m.competition, m.venue, m.field].filter(Boolean).join(" · ")}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function StandTable({ rows }: { rows: StandRow[] }) {
  if (rows.length === 0) return <p className="muted">Nog geen stand beschikbaar.</p>;
  return (
    <div className="table-wrap">
      <table className="stand">
        <thead>
          <tr><th>#</th><th>Team</th><th title="Gespeeld">G</th><th title="Gewonnen">W</th><th title="Gelijk">GL</th><th title="Verloren">V</th><th title="Doelsaldo">DS</th><th title="Punten">PNT</th></tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={r.own || isDsk(r.team) ? "own" : undefined}>
              <td>{r.pos}</td><td>{r.team}</td><td>{r.played}</td><td>{r.won}</td><td>{r.draw}</td><td>{r.lost}</td><td>{r.diff}</td><td><strong>{r.pts}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function NextMatch({ match }: { match: Match }) {
  return (
    <div className="card gold-edge next-match">
      <p className="eyebrow">Eerstvolgende wedstrijd</p>
      <p className="muted" style={{ margin: "0 0 12px" }}>{formatDate(match.date)} · {match.time} · {match.competition}</p>
      <div className="nm-teams">
        <TeamName name={match.home} />
        <span className="m-vs">vs</span>
        <TeamName name={match.away} />
      </div>
      {match.venue && <p className="muted" style={{ margin: "12px 0 0" }}>{[match.venue, match.field].filter(Boolean).join(" · ")}</p>}
    </div>
  );
}
