import Link from "next/link";
import Image from "next/image";
import { club, method, teams, liveData, kernwaarden, clubverhaal } from "@/lib/club";
import { CtaBand } from "@/components/ui";
import { SponsorGrid, SponsorSpotlight } from "@/components/Sponsors";
import { MatchList, NextMatch } from "@/components/Matches";
import { getProgramma, getUitslagen } from "@/lib/sportlink";

export const revalidate = 900;

const tickerText = Array(6).fill(`${club.tagline.toUpperCase()} ✦ DSK FITSTARZ ✦ ${club.fitstarzTagline.toUpperCase()} ✦ `).join("");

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
              Door<br />samenspel<br /><span className="gold">kampioen.</span>
            </h1>
            <p className="lead">
              DSK is al ruim een eeuw de voetbalclub van Haarlem-Oost. Met Fitstarz brengen we een nieuwe dynamiek in de club. Plezier voorop, en elke speler beter maken.
            </p>
            <div className="btn-row">
              <Link className="btn" href="/aanmelden">Aanmelden</Link>
              <Link className="btn ghost" href="/trainingstijden">Trainingstijden</Link>
            </div>
          </div>
          <Image className="hero-logo" src="/img/logo-dsk-fitstarz.png" alt="Logo DSK Fitstarz Haarlem-Oost" width={640} height={640} priority />
        </div>
      </section>

      <section className="story-hero">
        <div className="container story-grid">
          <figure className="story-photo">
            <Image src="/img/clubverhaal.jpg" alt="Speler van DSK Fitstarz in het zwart-gouden tenue aan de bal" width={1536} height={1024} sizes="(max-width: 860px) 100vw, 640px" />
            <figcaption>DSK Fitstarz · Haarlem-Oost</figcaption>
          </figure>
          <div>
            <p className="eyebrow">Het clubverhaal</p>
            <h2 className="story-title">Ruim 100 jaar <span className="gold">DSK</span></h2>
            {clubverhaal.text.map((t, i) => <p key={i} className={i === 0 ? "story-lead" : "story-p"}>{t}</p>)}
            <div className="btn-row">
              <Link className="btn" href="/aanmelden">Word lid van DSK</Link>
              <Link className="btn ghost" href="/huisregels">Onze huisregels</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true"><div className="ticker-track">{tickerText}{tickerText}</div></div>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Onze kernwaarden</p>
          <h2>Waar <span className="gold">DSK</span> voor staat</h2>
          <p className="lead">Door Samenspel Kampioen: samen een club waar iedereen zich welkom voelt. Dit vragen we van spelers, ouders, trainers en bezoekers.</p>
          <div className="values" style={{ marginTop: 36 }}>
            {kernwaarden.map((k, i) => (
              <div key={k.title} className="value">
                <span className="value-num gold">{String(i + 1).padStart(2, "0")}</span>
                <h3>{k.title}</h3>
                <p className="muted">{k.text}</p>
              </div>
            ))}
          </div>
          <p className="muted small" style={{ marginTop: 24 }}>
            Gebaseerd op het statuut normen en waarden en de gedragscode van DSK. Lees ook de <Link href="/huisregels">huisregels</Link> en de <Link href="/bestanden">documenten</Link>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container sd-banner">
          <Image src="/img/selectiedagen-poster.jpg" alt="Poster selectiedagen DSK Fitstarz" width={440} height={660} />
          <div>
            <p className="eyebrow">Selectiedagen · U7 t/m U15</p>
            <h2>Wij zijn op zoek naar <span className="gold">spelers</span></h2>
            <p className="lead">Vier selectiedagen op zondag vanaf maart 2027, met doorgroei per selectiedag. Selectie voor seizoen 2027–2028.</p>
            <div className="btn-row">
              <Link className="btn" href="/selectiedagen#aanmelden">Aanmelden</Link>
              <Link className="btn ghost" href="/selectiedagen">Meer info</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="container home-spotlight">
        <SponsorSpotlight seed="home" big />
      </div>

      <section className="section">
        <div className="container">
          <p className="eyebrow">Nieuwe dynamiek bij DSK</p>
          <h2>Fitstarz <span className="gold">Training DNA</span> Method<sup className="tm">™</sup></h2>
          <p className="lead">Fitstarz brengt een nieuwe dynamiek in de club: alle teams van DSK trainen volgens de methodieken van de Fitstarz Training DNA Method™, met een vast programma voor techniek, spelinzicht en fysieke training, afgestemd op elke leeftijd.</p>
          <div className="btn-row"><a className="btn ghost" href={club.fitstarzUrl} target="_blank" rel="noopener noreferrer">Bezoek Fitstarz</a></div>
          <div className="grid grid-4" style={{ marginTop: 36 }}>
            {method.map((m) => (
              <div key={m.n} className="card">
                <div className="num gold">{m.n}</div>
                <h3 style={{ marginTop: 12 }}>{m.title}</h3>
                <p className="muted" style={{ margin: 0 }}>{m.text}</p>
              </div>
            ))}
            <div className="card gold-edge">
              <p className="eyebrow" style={{ marginBottom: 8 }}>Fitstarz Academy & Fitstarz Pro</p>
              <h3>Analyse & volgsysteem</h3>
              <p className="muted" style={{ margin: "0 0 14px" }}>Wedstrijdanalyse en het persoonlijk volgen van de ontwikkeling zijn voorbehouden aan spelers van de Fitstarz Academy en Fitstarz Pro. Die trajecten staan los van de club.</p>
              <a href={club.fitstarzUrl} target="_blank" rel="noopener noreferrer" className="spotlight-cta">Meer over Fitstarz →</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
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
                <li><Link href="/faq">Veelgestelde vragen</Link></li>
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
