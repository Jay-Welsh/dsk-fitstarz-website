import { NextResponse } from "next/server";

const FIELDS = ["voornaam", "achternaam", "geboortedatum", "adres", "email", "telefoon", "helpen"] as const;

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Ongeldige aanvraag." }, { status: 400 });
  }

  const record: Record<string, string> = {};
  for (const f of FIELDS) {
    const v = typeof body[f] === "string" ? body[f].trim() : "";
    if (!v) return NextResponse.json({ error: "Vul alle verplichte velden in." }, { status: 400 });
    record[f] = v.slice(0, 500);
  }

  const { AIRTABLE_API_KEY, AIRTABLE_BASE_ID } = process.env;
  const table = process.env.AIRTABLE_TABLE_AANMELDINGEN || "Aanmeldingen";
  if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID) {
    return NextResponse.json(
      { error: "Aanmelden is nog niet ingesteld. Mail je aanmelding naar secretaris@hvvdsk.nl." },
      { status: 503 },
    );
  }

  const res = await fetch(`https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(table)}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${AIRTABLE_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      records: [{
        fields: {
          Voornaam: record.voornaam,
          Achternaam: record.achternaam,
          Geboortedatum: record.geboortedatum,
          Adres: record.adres,
          Email: record.email,
          Telefoon: record.telefoon,
          "Helpen als": record.helpen,
        },
      }],
      typecast: true,
    }),
  });

  if (!res.ok) {
    console.error("Airtable error", res.status, await res.text());
    return NextResponse.json({ error: "Versturen is niet gelukt. Probeer het later opnieuw." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
