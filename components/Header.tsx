"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/club";
import ThemeToggle from "@/components/ThemeToggle";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const path = usePathname();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => { setOpen(false); setSub(null); }, [path]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setSub(null); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSub(null); };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); };
  }, []);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          <Image src="/img/logo-dsk-fitstarz.png" alt="" width={48} height={48} priority />
          <span><span className="gold">DSK</span> <span className="brand-sub">Fitstarz</span></span>
        </Link>
        <div className="header-actions header-actions-mobile">
          <ThemeToggle />
        <button
          className="menu-toggle"
          aria-label={open ? "Menu sluiten" : "Menu openen"}
          aria-expanded={open}
          aria-controls="hoofdmenu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
        </div>
        <nav id="hoofdmenu" ref={navRef} className={`nav${open ? " open" : ""}`} aria-label="Hoofdmenu">
          {nav.map((n) =>
            "children" in n ? (
              <div key={n.label} className={`nav-group${sub === n.label ? " show" : ""}`}>
                <button
                  className="nav-group-btn"
                  aria-expanded={sub === n.label}
                  onClick={() => setSub((s) => (s === n.label ? null : n.label))}
                  data-active={n.children.some((c) => c.href === path) || undefined}
                >
                  {n.label}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
                </button>
                <div className="nav-sub">
                  {n.children.map((c) => (
                    <Link key={c.href} href={c.href} aria-current={path === c.href ? "page" : undefined}>{c.label}</Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>{n.label}</Link>
            ),
          )}
          <Link href="/aanmelden" className="btn">Aanmelden</Link>
          <span className="theme-desktop"><ThemeToggle /></span>
        </nav>
      </div>
    </header>
  );
}
