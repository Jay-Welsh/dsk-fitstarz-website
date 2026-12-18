// Haalt sponsorlogo's op naar public/img/sponsors/ en schrijft lib/sponsor-logos.json ({ logoId: "bestand" }).
// 1. Het logo zoals op hvvdsk.nl (VoetbalAssist).
// 2. Lukt dat niet: het logo van de website van de sponsor (og:image, apple-touch-icon of icoon).
// Gebruik: node scripts/import-sponsors.mjs
import { mkdir, writeFile, readFile, readdir, unlink } from "node:fs/promises";

const OUT = "public/img/sponsors";
const UA = { "User-Agent": "Mozilla/5.0 (compatible; DSK-Fitstarz-site/1.0; +https://github.com/Jay-Welsh/dsk-fitstarz-website)" };
const EXT = { "image/png": "png", "image/jpeg": "jpg", "image/jpg": "jpg", "image/webp": "webp", "image/svg+xml": "svg", "image/gif": "gif" };

const src = await readFile("lib/club.ts", "utf8");
const block = src.slice(src.indexOf("export const sponsors"), src.indexOf("];", src.indexOf("export const sponsors")));
const sponsors = [...block.matchAll(/name:\s*"([^"]+)",\s*href:\s*(null|"([^"]+)"),\s*logoId:\s*(\d+)/g)].map((m) => ({
  name: m[1], href: m[3] || null, logoId: Number(m[4]),
}));

async function fetchImage(url, minBytes = 300) {
  try {
    const res = await fetch(url, { headers: UA, redirect: "follow", signal: AbortSignal.timeout(15000) });
    const type = (res.headers.get("content-type") || "").split(";")[0].trim();
    if (!res.ok || !EXT[type]) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    return buf.length >= minBytes ? { buf, ext: EXT[type] } : null;
  } catch { return null; }
}

async function fromVoetbalAssist(id) {
  return fetchImage(`https://cache.voetbalassist.nl/ImageResizer/Data/DSK/Modules/Banner/Front/Sponsors/${id}.png?w=400&h=400&mode=max`);
}

async function fromWebsite(href) {
  if (!href || /facebook\.com|oozo\.nl/.test(href)) return null; // daar staat geen bruikbaar logo
  let html = "";
  try {
    const res = await fetch(href, { headers: UA, redirect: "follow", signal: AbortSignal.timeout(15000) });
    if (!res.ok) return null;
    html = await res.text();
  } catch { return null; }
  const base = new URL(href);
  const attr = (tag, name) => tag.match(new RegExp(`${name}\\s*=\\s*["']([^"']+)["']`, "i"))?.[1];
  const candidates = [];
  // Voorkeur: een <img> met "logo" in class/id/alt/src, dan apple-touch-icon, dan og:image, dan icoon.
  for (const tag of html.match(/<img\b[^>]*>/gi) || []) {
    if (/logo/i.test(tag)) { const s = attr(tag, "src") || attr(tag, "data-src"); if (s && !s.startsWith("data:")) candidates.push(s); }
  }
  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    const rel = (attr(tag, "rel") || "").toLowerCase();
    if (rel.includes("apple-touch-icon")) candidates.push(attr(tag, "href"));
  }
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    if (/og:image/i.test(tag)) candidates.push(attr(tag, "content"));
  }
  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    const rel = (attr(tag, "rel") || "").toLowerCase();
    if (rel === "icon" || rel === "shortcut icon") candidates.push(attr(tag, "href"));
  }
  for (const c of candidates.filter(Boolean)) {
    let url;
    try { url = new URL(c, base).toString(); } catch { continue; }
    const img = await fetchImage(url, 500);
    if (img) return img;
  }
  return null;
}

await mkdir(OUT, { recursive: true });
for (const f of await readdir(OUT)) if (f !== ".gitkeep") await unlink(`${OUT}/${f}`);

// Witranden rond het logo wegsnijden (sharp wordt in de GitHub-actie geïnstalleerd; lokaal optioneel).
let sharp = null;
try { sharp = (await import("sharp")).default; } catch { console.log("(sharp niet beschikbaar: logo's niet bijgesneden)"); }
async function trim(img) {
  if (!sharp || img.ext === "svg") return img;
  try {
    const buf = await sharp(img.buf).trim({ threshold: 18 }).png().toBuffer();
    return { buf, ext: "png" };
  } catch { return img; }
}

const logos = {};
for (const s of sponsors) {
  let img = await fromVoetbalAssist(s.logoId);
  let bron = "hvvdsk.nl";
  if (!img) { img = await fromWebsite(s.href); bron = "website sponsor"; }
  if (!img) { console.log(`✗ ${s.name}: geen logo gevonden (naam wordt getoond)`); continue; }
  img = await trim(img);
  const file = `${s.logoId}.${img.ext}`;
  await writeFile(`${OUT}/${file}`, img.buf);
  logos[s.logoId] = file;
  console.log(`✓ ${s.name}: ${file} (${bron})`);
}
await writeFile("lib/sponsor-logos.json", JSON.stringify(logos, null, 2) + "\n");
console.log(`Klaar: ${Object.keys(logos).length}/${sponsors.length} logo's.`);
