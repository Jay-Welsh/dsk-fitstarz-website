// Haalt de sponsorlogo's van hvvdsk.nl (VoetbalAssist) op naar public/img/sponsors/<logoId>.png
// en schrijft lib/sponsor-logos.json (de logo's die gelukt zijn).
import { mkdir, writeFile, readFile } from "node:fs/promises";

const OUT = "public/img/sponsors";
const src = await readFile("lib/club.ts", "utf8");
const ids = [...src.matchAll(/logoId:\s*(\d+)/g)].map((m) => Number(m[1]));
const url = (id) => `https://cache.voetbalassist.nl/ImageResizer/Data/DSK/Modules/Banner/Front/Sponsors/${id}.png?w=400&h=400&mode=max`;

await mkdir(OUT, { recursive: true });
const ok = [];
for (const id of ids) {
  try {
    const res = await fetch(url(id));
    const type = res.headers.get("content-type") || "";
    if (!res.ok || !type.startsWith("image/")) { console.log(`✗ ${id} (${res.status})`); continue; }
    await writeFile(`${OUT}/${id}.png`, Buffer.from(await res.arrayBuffer()));
    ok.push(id);
    console.log(`✓ ${id}`);
  } catch (e) {
    console.log(`✗ ${id} (${e.message})`);
  }
}
await writeFile("lib/sponsor-logos.json", JSON.stringify(ok.sort((a, b) => a - b)) + "\n");
console.log(`Klaar: ${ok.length}/${ids.length} logo's.`);
