// Zelfbeheer door de club via een Google Sheet (Bestand → Delen → Publiceren op internet → tabblad "Sponsoren" → CSV).
// Zet de CSV-link in Vercel als SPONSOREN_CSV_URL. Wijzigingen staan binnen ~5 minuten op de site.
// Kolommen (eerste rij, hoofdletters maken niet uit):
//   Naam | Website | Logo | Actief | Spotlight | Spotlight tekst | Volgorde
// - Logo: optioneel, een openbare afbeeldingslink. Leeg = het logo dat al op de site staat (op naam).
// - Actief: "nee" verbergt de sponsor. Leeg = ja.
// - Spotlight: "ja" = deze sponsor wordt uitgelicht (homepage en alle pagina's). Meerdere = ze wisselen elkaar af.
// - Spotlight tekst: optioneel, bijv. "10% korting voor DSK-leden".
// Zonder sheet (of als die niet bereikbaar is) gebruikt de site de lijst uit lib/club.ts.
import { sponsors as fallback, type Sponsor } from "@/lib/club";
import logos from "@/lib/sponsor-logos.json";

export const BEHEER_REVALIDATE = 300;

export type SiteSponsor = {
  name: string;
  href: string | null;
  logo: string | null; // pad of url
  spotlight: boolean;
  spotlightText: string;
};

const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const localLogo = (s: Sponsor) => {
  const f = (logos as Record<string, string>)[String(s.logoId)];
  return f ? `/img/sponsors/${f}` : null;
};
const fromFallback = (): SiteSponsor[] =>
  fallback.map((s) => ({ name: s.name, href: s.href, logo: localLogo(s), spotlight: false, spotlightText: "" }));

/** Kleine CSV-parser (ondersteunt aanhalingstekens, komma's en regeleinden in velden). */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim() !== ""));
}

const yes = (v: string) => ["ja", "j", "yes", "y", "x", "1", "true", "waar"].includes(v.trim().toLowerCase());
const no = (v: string) => ["nee", "n", "no", "0", "false", "onwaar"].includes(v.trim().toLowerCase());

function cleanUrl(v: string): string | null {
  const t = v.trim();
  if (!t) return null;
  const u = /^https?:\/\//i.test(t) ? t : `https://${t}`;
  try { const p = new URL(u); return p.protocol === "http:" || p.protocol === "https:" ? p.toString() : null; } catch { return null; }
}

export async function getSponsors(): Promise<SiteSponsor[]> {
  const url = process.env.SPONSOREN_CSV_URL;
  if (!url) return fromFallback();
  try {
    const res = await fetch(url, { next: { revalidate: BEHEER_REVALIDATE } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const rows = parseCsv(await res.text());
    if (rows.length < 2) throw new Error("lege sheet");
    const head = rows[0].map((h) => key(h));
    const col = (...names: string[]) => head.findIndex((h) => names.map(key).includes(h));
    const iNaam = col("naam", "sponsor"), iWeb = col("website", "link", "url"), iLogo = col("logo", "logourl");
    const iActief = col("actief", "tonen"), iSpot = col("spotlight", "uitgelicht"), iTekst = col("spotlighttekst", "tekst");
    const iVolg = col("volgorde");
    if (iNaam < 0) throw new Error("kolom Naam ontbreekt");
    const byName = new Map(fallback.map((s) => [key(s.name), s]));
    const list = rows.slice(1)
      .map((r, n) => ({ r, n }))
      .filter(({ r }) => (r[iNaam] || "").trim() && !(iActief >= 0 && no(r[iActief] || "")))
      .map(({ r, n }) => {
        const name = r[iNaam].trim();
        const known = byName.get(key(name));
        const logo = (iLogo >= 0 && cleanUrl(r[iLogo] || "")) || (known ? localLogo(known) : null);
        return {
          order: iVolg >= 0 && r[iVolg]?.trim() ? Number(r[iVolg]) : 1000 + n,
          s: {
            name,
            href: iWeb >= 0 ? cleanUrl(r[iWeb] || "") : known?.href ?? null,
            logo,
            spotlight: iSpot >= 0 && yes(r[iSpot] || ""),
            spotlightText: iTekst >= 0 ? (r[iTekst] || "").trim().slice(0, 160) : "",
          } satisfies SiteSponsor,
        };
      })
      .sort((a, b) => a.order - b.order)
      .map((x) => x.s);
    return list.length ? list : fromFallback();
  } catch (e) {
    console.error("Sponsoren-sheet niet bruikbaar, val terug op lib/club.ts:", e);
    return fromFallback();
  }
}

/** Kiest de spotlight-sponsor: eerst uit de sponsoren met Spotlight = ja, anders uit alle. `seed` laat het per pagina wisselen. */
export function pickSpotlight(list: SiteSponsor[], seed: string): SiteSponsor | null {
  const pool = list.some((s) => s.spotlight) ? list.filter((s) => s.spotlight) : list;
  if (!pool.length) return null;
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return pool[h % pool.length];
}
