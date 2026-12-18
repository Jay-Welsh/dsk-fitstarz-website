import { getSponsors, pickSpotlight, type SiteSponsor } from "@/lib/beheer";

function SponsorLink({ s, className, children }: { s: SiteSponsor; className: string; children: React.ReactNode }) {
  if (!s.href) return <div className={className}>{children}</div>;
  return (
    <a className={className} href={s.href} target="_blank" rel="sponsored noopener noreferrer" aria-label={`${s.name} (opent in nieuw tabblad)`}>
      {children}
    </a>
  );
}

function Mark({ s, size }: { s: SiteSponsor; size: number }) {
  return s.logo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={s.logo} alt={s.name} width={size} height={size} loading="lazy" />
  ) : (
    <span className="sponsor-name">{s.name}</span>
  );
}

/** Balk met alle sponsoren, onderaan elke pagina (zoals op hvvdsk.nl). */
export async function SponsorBar() {
  const list = await getSponsors();
  const row = list.map((s) => (
    <SponsorLink key={s.name} s={s} className="sponsor-chip">
      <Mark s={s} size={64} />
    </SponsorLink>
  ));
  return (
    <section className="sponsor-bar" aria-labelledby="sponsorbalk-titel">
      <div className="container">
        <p id="sponsorbalk-titel" className="eyebrow">Mogelijk gemaakt door onze sponsoren</p>
      </div>
      <div className="sponsor-track-wrap">
        <div className="sponsor-track">
          <div className="sponsor-set">{row}</div>
          <div className="sponsor-set" aria-hidden="true" inert>{row}</div>
        </div>
      </div>
    </section>
  );
}

/** Uitgelichte sponsor. Het bestuur kiest wie (Spotlight = ja in de sheet); `seed` wisselt per pagina als er meerdere zijn. */
export async function SponsorSpotlight({ seed, label = "Sponsor in de spotlight", big = false }: { seed: string; label?: string; big?: boolean }) {
  const s = pickSpotlight(await getSponsors(), seed);
  if (!s) return null;
  return (
    <aside className={`spotlight${big ? " spotlight-big" : ""}`} aria-label={label}>
      <SponsorLink s={s} className="spotlight-inner">
        <div className="spotlight-logo"><Mark s={s} size={big ? 160 : 96} /></div>
        <div>
          <p className="eyebrow" style={{ marginBottom: 4 }}>{label}</p>
          <p className="spotlight-name">{s.name}</p>
          {s.spotlightText && <p className="spotlight-text">{s.spotlightText}</p>}
          {s.href && <span className="spotlight-cta">Bezoek website →</span>}
        </div>
      </SponsorLink>
    </aside>
  );
}

/** Volledig overzicht (homepage). */
export async function SponsorGrid() {
  const list = await getSponsors();
  return (
    <div className="sponsor-grid">
      {list.map((s) => (
        <SponsorLink key={s.name} s={s} className="sponsor-tile">
          <Mark s={s} size={88} />
        </SponsorLink>
      ))}
    </div>
  );
}
