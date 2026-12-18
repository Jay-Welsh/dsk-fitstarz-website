import Link from "next/link";
import Image from "next/image";
import { club, method, teams, liveData } from "@/lib/club";
import { CtaBand } from "@/components/ui";
import { SponsorGrid } from "@/components/Sponsors";
import { MatchList, NextMatch } from "@/components/Matches";
import { getProgramma, getUitslagen } from "@/lib/sportlink";

export const revalidate = 900;

const tickerText = Array(8).fill(`DSK FITSTARZ ✦ ${club.tagline.toUpperCase()} ✦ `).join("");

export default async function Home() {
  const [programma, uitslagen] = await Promise.all([getProgramma({ dagen: 14 }), getUitslagen({ dagen: 14 })]);
  const senioren = teams.filter((t) => t.category === "Senioren");
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">{club.subtitle}</p>
            <h1>
              Powerful<br />beyond<br /><span className="gold">measure.</span>
            </h1>
            <p className="lead">
              Clubvoetbal van DSK, getraind volgens de Fitstarz-methode. Plezier voorop, en elke speler beter maken.
            </p>
            <div className="btn-row">
              <Link className="btn" href="/aanmelden">Aanmelden</Link>
              <Link className="btn ghost" href="/trainingstijden">Trainingstijden</Link>
            </div>
          </div>
          <Image className="hero-logo" src="/img/logo-dsk-fitstarz.png" alt="Logo DSK Fitstarz Haarlem-Oost" width={640} height={640} priority />
        </div>
      </section>

      <div className="ticker" aria-hidden="true"><div className="ticker-track">{tickerText}{tickerText}</div></div>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Snel naar</p>
          <h2>Wedstrijd&shy;centrum</h2>
          <div className="grid grid-3" style={{ marginTop: 32 }}>
            <div className="card">
              <h3>Overzicht</h3>
              <ul className="link-list">
                <li><Link href="/programma">Programma</Link></li>
                <li><Link href="/uitslagen">Uitslagen</Link></li>
                <li><Link href="/afgelastingen">Afgelastingen</Link></li>
              </ul>
            </div>
            <div className="card">
              <h3>Teams</h3>
              <ul className="link-list">
                {senioren.map((t) => <li key={t.slug}><Link href={`/teams/${t.slug}`}>{t.name}</Link></li>)}
                <li><Link href="/teams#jeugd">Alle jeugdteams</Link></li>
              </ul>
            </div>
            <div className="card">
              <h3>Info</h3>
              <ul className="link-list">
                <li><Link href="/aanmelden">Aanmelden</Link></li>
                <li><Link href="/contributie">Contributie</Link></li>
                <li><Link href="/huisregels">Huisregels</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
          </div>
          {programma && uitslagen ? (
            <div className="grid grid-2" style={{ marginTop: 40, alignItems: "start" }}>
              {programma[0] ? <NextMatch match={programma[0]} /> : <p className="card muted">Geen wedstrijden in de komende twee weken.</p>}
              <div>
                <h3>Laatste uitslagen</h3>
                <MatchList matches={uitslagen.slice(0, 6)} kind="uitslagen" empty="Nog geen uitslagen." />
              </div>
            </div>
          ) : (
            <p className="muted" style={{ marginTop: 20, fontSize: 14 }}>
              Uitslagen en programma volgen de KNVB. Tot de koppeling live is: <a href={liveData.programma} target="_blank" rel="noopener noreferrer">programma op hvvdsk.nl</a>.
            </p>
          )}
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <p className="eyebrow">Zo trainen wij</p>
          <h2>De <span className="gold">Fitstarz</span>-methode</h2>
          <p className="lead">Een vast programma, wedstrijdanalyse en een volgsysteem waarin elke speler zijn eigen groei ziet.</p>
          <div className="grid grid-4" style={{ marginTop: 36 }}>
            {method.map((m) => (
              <div key={m.n} className="card">
                <div className="num gold">{m.n}</div>
                <h3 style={{ marginTop: 12 }}>{m.title}</h3>
                <p className="muted" style={{ margin: 0 }}>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Mogelijk gemaakt door</p>
          <h2>Onze sponsoren</h2>
          <div style={{ marginTop: 32 }}><SponsorGrid /></div>
        </div>
      </section>

      <CtaBand
        title="Speel bij DSK"
        lead="Plezier staat voorop. Meld je aan als speler, en kijk ook of je de club als vrijwilliger kunt helpen."
        href="/aanmelden"
        label="Naar aanmelden"
      />
    </>
  );
}
