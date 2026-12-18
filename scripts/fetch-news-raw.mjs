// Stap 1 van de nieuwsmigratie: haalt het nieuwsoverzicht, het archief en alle berichten van hvvdsk.nl
// ruw op naar import-cache/news/ (wordt daarna omgezet naar lib/news.json en weer verwijderd).
import { mkdir, writeFile } from "node:fs/promises";
const OUT = "import-cache/news";
const BASE = "https://www.hvvdsk.nl";
const UA = { "User-Agent": "Mozilla/5.0 (compatible; DSK-Fitstarz-site/1.0)" };
await mkdir(OUT, { recursive: true });
const get = async (u) => { try { const r = await fetch(u, { headers: UA }); return r.ok ? await r.text() : ""; } catch { return ""; } };

const pages = ["/1/nieuws/?tid=1", "/1/nieuws/", "/1/home/"];
let html = "";
for (const p of pages) { const h = await get(BASE + p); html += h; await writeFile(`${OUT}/overview-${p.replace(/\W+/g, "_")}.html`, h); }
// archieflinks volgen
for (const m of new Set([...html.matchAll(/href="([^"]*archief[^"]*)"/gi)].map((m) => m[1]))) {
  const u = m.startsWith("http") ? m : BASE + m;
  const h = await get(u); html += h; await writeFile(`${OUT}/archief-${u.replace(/\W+/g, "_").slice(-60)}.html`, h);
}
const ids = new Set([...html.matchAll(/\/1\/(\d+)\/([a-z0-9-]+)\//g)].map((m) => `${m[1]}|${m[2]}`));
console.log(`${ids.size} berichten gevonden`);
for (const key of ids) {
  const [id, slug] = key.split("|");
  const h = await get(`${BASE}/1/${id}/${slug}/`);
  if (h) await writeFile(`${OUT}/item-${id}.html`, h);
  const img = await fetch(`https://website.storage/Data/DSK/Modules/NieuwsItem/Front/Images/${id}.jpg`, { headers: UA }).catch(() => null);
  if (img?.ok && (img.headers.get("content-type") || "").startsWith("image/")) {
    await mkdir("public/img/nieuws", { recursive: true });
    await writeFile(`public/img/nieuws/${id}.jpg`, Buffer.from(await img.arrayBuffer()));
  }
  console.log(`✓ ${id} ${slug}`);
}
