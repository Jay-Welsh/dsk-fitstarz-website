import type { Metadata } from "next";
import { SponsorSpotlight } from "@/components/Sponsors";
import { PageHero } from "@/components/ui";
import { club, contacts } from "@/lib/club";
export const metadata: Metadata = { title: "Contact" };
export default function Page() {
  return (
    <>
      <PageHero eyebrow="Neem contact op" title="Con" gold="tact" lead="Mail direct naar de juiste persoon binnen de club." />
      <section className="section">
        <div className="container grid grid-3">
          {contacts.map((c) => (
            <div key={c.role} className="card contact-card">
              <p className="eyebrow">{c.role}</p>
              {c.email.startsWith("[") ? <span className="muted contact-mail">{c.email}</span> : <a href={`mailto:${c.email}`} className="contact-mail">{c.email.split("@")[0]}<wbr />@{c.email.split("@")[1]}</a>}
            </div>
          ))}
        </div>
      </section>
      <section className="section alt">
        <div className="container grid grid-2">
          <div>
            <p className="eyebrow">Ons thuishonk</p>
            <h2>{club.location.park}</h2>
            <p className="lead" style={{ margin: 0 }}>{club.location.street}<br />{club.location.city}</p>
            <div className="btn-row">
              <a className="btn" href={club.location.mapsUrl} target="_blank" rel="noopener noreferrer">Plan je route</a>
              <a className="btn ghost" href={club.socials[0].href} target="_blank" rel="noopener noreferrer">DSK op Facebook</a>
            </div>
          </div>
          <div className="card">
            <dl className="facts">
              <dt>Parkeren</dt><dd>{club.location.parking}</dd>
              <dt>OV</dt><dd>{club.location.transit}</dd>
              <dt>Kantine</dt><dd>{club.location.canteen}</dd>
            </dl>
          </div>
        </div>
      </section>
      <div className="container spotlight-wrap"><SponsorSpotlight seed="contact" /></div>
    </>
  );
}
