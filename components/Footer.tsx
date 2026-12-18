import Link from "next/link";
import Image from "next/image";
import { club, footerNav } from "@/lib/club";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Image src="/img/logo-dsk-fitstarz.png" alt="DSK Fitstarz logo" width={96} height={96} style={{ borderRadius: "50%" }} />
            <div>
              <p className="footer-club"><span className="gold">DSK</span></p>
              <p className="footer-tag">{club.tagline}</p>
              <p className="muted small" style={{ margin: "6px 0 0" }}>{club.subtitle}</p>
              <p className="muted small" style={{ margin: "4px 0 0" }}><a href={club.location.mapsUrl} target="_blank" rel="noopener noreferrer">{club.location.street}, {club.location.city}</a></p>
              <p className="muted small" style={{ margin: "10px 0 0", letterSpacing: ".18em", textTransform: "uppercase" }}>
                met <a href={club.fitstarzUrl} target="_blank" rel="noopener noreferrer" className="gold-link">Fitstarz</a> · {club.fitstarzTagline}
              </p>
            </div>
          </div>
          {footerNav.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map(([href, label]) => (
                  <li key={href}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>{club.legal} · <Link href="/privacy">Privacy</Link></span>
          <span className="socials">
            {club.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="social-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z"/></svg>
                Volg DSK op {s.label}
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
