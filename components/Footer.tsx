import Link from "next/link";
import Image from "next/image";
import { club, footerNav } from "@/lib/club";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Image src="/img/logo-dsk-fitstarz.png" alt="DSK Fitstarz logo" width={96} height={96} style={{ borderRadius: "50%", marginBottom: 16 }} />
            <p className="eyebrow">{club.tagline}</p>
            <p className="muted" style={{ margin: 0 }}>{club.subtitle}</p>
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
          <span>
            {club.socials.map((s, i) => (
              <span key={s.label}>{i > 0 && " · "}<a href={s.href} rel="noopener noreferrer" target="_blank">{s.label}</a></span>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
