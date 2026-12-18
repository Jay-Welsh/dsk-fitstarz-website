// Haalt de fotogalerij van hvvdsk.nl (VoetbalAssist) op en zet de foto's in public/img/galerij.
// Gebruik: node scripts/import-gallery.mjs [maxId]
// De galerij nummert foto's oplopend (Items/<id>.jpg); we proberen 1..maxId en bewaren wat bestaat.
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";

const MAX_ID = Number(process.argv[2] || 400);
const MISS_STOP = 60; // stop na zoveel opeenvolgende missers boven de hoogste gevonden foto
const OUT = "public/img/galerij";
const MANIFEST = "lib/gallery.json";
const url = (id) =>
  `https://cache.voetbalassist.nl/ImageResizer/Data/DSK/Modules/MediaGallery/Front/Items/${id}.jpg?w=1600&h=1600&mode=max&quality=82`;

await mkdir(OUT, { recursive: true });
const existing = existsSync(MANIFEST) ? JSON.parse(await readFile(MANIFEST, "utf8")) : [];
const have = new Set(existing.map((p) => p.id));
const photos = [...existing];
let misses = 0, found = 0;

for (let id = 1; id <= MAX_ID; id++) {
  if (have.has(id)) { misses = 0; continue; }
  try {
    const res = await fetch(url(id));
    const type = res.headers.get("content-type") || "";
    if (!res.ok || !type.startsWith("image/")) {
      if (++misses >= MISS_STOP && found > 0) break;
      continue;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 2000) { misses++; continue; }
    const file = `${id}.jpg`;
    await writeFile(`${OUT}/${file}`, buf);
    photos.push({ id, src: `/img/galerij/${file}` });
    misses = 0; found++;
    process.stdout.write(`✓ ${id} `);
  } catch (e) {
    misses++;
  }
}

photos.sort((a, b) => b.id - a.id); // nieuwste eerst, zoals op hvvdsk.nl
await writeFile(MANIFEST, JSON.stringify(photos, null, 2) + "\n");
console.log(`\nKlaar: ${found} nieuwe foto's, ${photos.length} totaal.`);
