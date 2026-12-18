// Koppeling met Sportlink Club.Dataservice (de bron achter voetbal.nl).
// Docs: https://sportlinkservices.freshdesk.com/nl/support/solutions/articles/9000062942
// Zet SPORTLINK_CLIENT_ID in Vercel (Sportlink Club → Gebruikersbeheer → tabblad Clubsite).
// Zonder client ID geven alle functies null terug en tonen de pagina's hun terugvaloptie.
import { teams, type Team } from "@/lib/club";
import { mock } from "@/lib/sportlink-mock";

const BASE = "https://data.sportlink.com";
export const REVALIDATE = 900; // 15 minuten

type Row = Record<string, unknown>;

export function sportlinkEnabled() {
  return Boolean(process.env.SPORTLINK_CLIENT_ID) || process.env.SPORTLINK_MOCK === "1";
}

async function get(article: string, params: Record<string, string | number> = {}): Promise<Row[] | null> {
  if (process.env.SPORTLINK_MOCK === "1") return mock(article, params);
  const clientId = process.env.SPORTLINK_CLIENT_ID;
  if (!clientId) return null;
  const qs = new URLSearchParams({ client_id: clientId });
  for (const [k, v] of Object.entries(params)) qs.set(k, String(v));
  try {
    const res = await fetch(`${BASE}/${article}?${qs}`, { next: { revalidate: REVALIDATE } });
    if (!res.ok) {
      console.error(`Sportlink ${article}: HTTP ${res.status}`);
      return null;
    }
    const data = await res.json();
    if (!Array.isArray(data)) {
      console.error(`Sportlink ${article}: onverwacht antwoord`, JSON.stringify(data).slice(0, 200));
      return null;
    }
    return data;
  } catch (e) {
    console.error(`Sportlink ${article}:`, e);
    return null;
  }
}

/** Eerste niet-lege waarde van een van de opgegeven velden (veldnamen verschillen soms per artikel). */
export function f(row: Row, ...keys: string[]): string {
  for (const k of keys) {
    const v = row[k];
    if (v !== undefined && v !== null && String(v).trim() !== "") return String(v).trim();
  }
  return "";
}

// ---------- Teams ----------
export type SlTeam = { teamcode: string; poulecode: string; teamnaam: string; competitie: string };

// "DSK JO12-1", "Dsk JO12-1 (zat)", "DSK 1 zaterdag" → "jo121" / "1"
const norm = (s: string) =>
  s.toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/\b(zaterdag|zondag|zat|zon|za|zo)\b/g, "")
    .replace(/[^a-z0-9]/g, "")
    .replace(/^(hvv)?dsk(fitstarz)?/, "");

export async function getSportlinkTeams(): Promise<SlTeam[] | null> {
  const rows = await get("teams", { gebruiklokaleteamgegevens: "NEE" });
  if (!rows) return null;
  return rows.map((r) => ({
    teamcode: f(r, "teamcode"),
    poulecode: f(r, "poulecode"),
    teamnaam: f(r, "teamnaam"),
    competitie: f(r, "competitienaam", "klassepoule", "klasse"),
  }));
}

/** Zoekt het Sportlink-team bij een team van de site: eerst op vaste teamcode, anders op naam. */
export async function findSportlinkTeam(team: Team): Promise<SlTeam[] | null> {
  const all = await getSportlinkTeams();
  if (!all) return null;
  if (team.sportlinkTeamcode) return all.filter((t) => t.teamcode === team.sportlinkTeamcode);
  const key = norm(team.name);
  return all.filter((t) => norm(t.teamnaam) === key);
}

// ---------- Wedstrijden ----------
export type Match = {
  code: string;
  date: string; // YYYY-MM-DD
  time: string;
  home: string;
  away: string;
  team: string;
  competition: string;
  venue: string;
  field: string;
  status: string;
  score: string;
};

function toMatch(r: Row): Match {
  // kaledatum = "2019-03-30 00:00:00.00", wedstrijddatum = ISO; afgelastingen hebben alleen "datum" ("30 mrt.")
  const raw = f(r, "kaledatum", "wedstrijddatum", "datumopgemaakt", "datum");
  return {
    code: f(r, "wedstrijdcode", "wedstrijdnummer"),
    date: /^\d{4}-\d{2}-\d{2}/.test(raw) ? raw.slice(0, 10) : raw,
    time: f(r, "aanvangstijd", "tijd"),
    home: f(r, "thuisteam"),
    away: f(r, "uitteam"),
    team: f(r, "teamnaam"),
    competition: f(r, "competitie", "competitienaam", "competitiesoort"),
    venue: f(r, "accommodatie", "locatie"),
    field: f(r, "veld"),
    status: f(r, "status"),
    score: f(r, "uitslag", "uitslag-regulier"),
  };
}

export async function getProgramma(opts: { teamcode?: string; dagen?: number } = {}): Promise<Match[] | null> {
  const p: Record<string, string | number> = {
    aantaldagen: opts.dagen ?? (opts.teamcode ? 120 : 28),
    eigenwedstrijden: "JA",
    sorteervolgorde: "datum-team-tijd",
    gebruiklokaleteamgegevens: "NEE",
    aantalregels: 300,
  };
  if (opts.teamcode) p.teamcode = opts.teamcode;
  const rows = await get("programma", p);
  return rows ? rows.map(toMatch) : null;
}

export async function getUitslagen(opts: { teamcode?: string; dagen?: number } = {}): Promise<Match[] | null> {
  const p: Record<string, string | number> = {
    aantaldagen: opts.dagen ?? (opts.teamcode ? 250 : 21),
    eigenwedstrijden: "JA",
    sorteervolgorde: "datum-omgekeerd",
    gebruiklokaleteamgegevens: "NEE",
    aantalregels: 300,
  };
  if (opts.teamcode) p.teamcode = opts.teamcode;
  const rows = await get("uitslagen", p);
  return rows ? rows.map(toMatch) : null;
}

export async function getAfgelastingen(): Promise<Match[] | null> {
  const rows = await get("afgelastingen", { aantaldagen: 30, aantalregels: 100, sorteervolgorde: "datum", gebruiklokaleteamgegevens: "NEE" });
  return rows ? rows.map(toMatch) : null;
}

// ---------- Stand ----------
export type StandRow = { pos: string; team: string; played: string; won: string; draw: string; lost: string; gf: string; ga: string; diff: string; pts: string; own: boolean };

export async function getStand(poulecode: string): Promise<StandRow[] | null> {
  const rows = await get("poulestand", { poulecode, gebruiklokaleteamgegevens: "NEE" });
  if (!rows) return null;
  return rows.map((r) => ({
    pos: f(r, "positie"),
    team: f(r, "teamnaam", "team"),
    played: f(r, "gespeeldewedstrijden", "gespeeld"),
    won: f(r, "gewonnen"),
    draw: f(r, "gelijk"),
    lost: f(r, "verloren"),
    gf: f(r, "doelpuntenvoor"),
    ga: f(r, "doelpuntentegen"),
    diff: f(r, "doelsaldo"),
    pts: f(r, "punten"),
    own: ["true", "ja", "1"].includes(f(r, "eigenteam").toLowerCase()),
  }));
}

// ---------- Helpers ----------
export function formatDate(d: string, withYear = false) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  return new Intl.DateTimeFormat("nl-NL", { weekday: "long", day: "numeric", month: "long", ...(withYear ? { year: "numeric" } : {}), timeZone: "Europe/Amsterdam" })
    .format(new Date(`${d}T12:00:00Z`));
}

export function groupByDate(list: Match[]) {
  const map = new Map<string, Match[]>();
  for (const m of list) {
    const k = m.date || "Onbekend";
    if (!map.has(k)) map.set(k, []);
    map.get(k)!.push(m);
  }
  for (const l of map.values()) l.sort((a, b) => a.time.localeCompare(b.time));
  return [...map.entries()];
}

export function normTeamName(s: string) {
  return norm(s);
}

export function siteTeamFor(name: string) {
  const key = norm(name);
  return teams.find((t) => norm(t.name) === key);
}
