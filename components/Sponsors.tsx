import { sponsors, type Sponsor } from "@/lib/club";
import logos from "@/lib/sponsor-logos.json";

const logoFile = (s: Sponsor): string | undefined => (logos as Record<string, string>)[String(s.logoId)];

function SponsorLink({ s, className, children }: { s: Sponsor; className: string; children: React.ReactNode }) {
  if (!s.href) return <div className={className}>{children}</div>;
  return (
    <a className={className} href={s.href} target="_blank" rel="sponsored noopener noreferrer" aria-label={`${s.name} (opent in nieuw tabblad)`}>
      {children}
    </a>
  );
}

function Mark({ s, size }: { s: Sponsor; size: number }) {
  const file = logoFile(s);
  return file ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/img/sponsors/${file}`} alt={s.name} width={size} height={size} loading="lazy" />
  ) : (
    <span className="sponsor-name">{s.name}</span>
  );
}

/** Balk met alle sponsoren, onderaan elke pagina (zoals op hvvdsk.nl). */
export function SponsorBar() {
  const row = sponsors.map((s) => (
    <SponsorLink key={s.logoId} s={s} className="sponsor-chip">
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

/** Eén uitgelichte sponsor in de pagina. `seed` kiest per pagina steeds een andere sponsor. */
export function SponsorSpotlight({ seed, label = "Sponsor in de spotlight" }: { seed: string; label?: string }) {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const s = sponsors[h % sponsors.length];
  return (
    <aside className="spotlight" aria-label={label}>
      <SponsorLink s={s} className="spotlight-inner">
        <div className="spotlight-logo"><Mark s={s} size={96} /></div>
        <div>
          <p className="eyebrow" style={{ marginBottom: 4 }}>{label}</p>
          <p className="spotlight-name">{s.name}</p>
          {s.href && <span className="spotlight-cta">Bezoek website →</span>}
        </div>
      </SponsorLink>
    </aside>
  );
}

/** Volledig overzicht (homepage). */
export function SponsorGrid() {
  return (
    <div className="sponsor-grid">
      {sponsors.map((s) => (
        <SponsorLink key={s.logoId} s={s} className="sponsor-tile">
          <Mark s={s} size={88} />
        </SponsorLink>
      ))}
    </div>
  );
}
