import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const FIELDS = ["voornaam", "achternaam", "geboortedatum", "adres", "email", "telefoon", "helpen"] as const;
type Aanmelding = Record<(typeof FIELDS)[number], string>;

const LABELS: Aanmelding = {
  voornaam: "Voornaam",
  achternaam: "Achternaam",
  geboortedatum: "Geboortedatum",
  adres: "Adres",
  email: "E-mailadres",
  telefoon: "Telefoonnummer",
  helpen: "Kan DSK helpen met",
};

// Publiek adres; stuurt door naar de Gmail van de jeugdopleiding (doorsturing instellen bij de domeinbeheerder).
const FALLBACK_EMAIL = "jeugdopleiding@hvvdsk.nl";

// Stuurt de aanmelding als e-mail via Gmail (SMTP met een app-wachtwoord).
async function sendMail(a: Aanmelding) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return "skipped" as const;

  const to = process.env.AANMELDING_TO || user;
  const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
  const text = FIELDS.map((f) => `${LABELS[f]}: ${a[f]}`).join("\n");

  await transporter.sendMail({
    from: `"DSK Fitstarz website" <${user}>`,
    to,
    replyTo: a.email,
    subject: `Nieuwe aanmelding: ${a.voornaam} ${a.achternaam}`,
    text: `Nieuwe aanmelding via de website.\n\n${text}\n\nBeantwoorden gaat direct naar ${a.email}.`,
  });
  return "sent" as const;
}

// Optioneel: zet de aanmelding ook in Airtable.
async function saveAirtable(a: Aanmelding) {
  const { AIRTABLE_API_KEY, AIRTABLE_BASE_ID } = process.env;
  if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID) return "skipped" as const;
  const table = process.env.AIRTABLE_TABLE_AANMELDINGEN || "Aanmeldingen";
  const res = await fetch(`https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(table)}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${AIRTABLE_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      records: [{
        fields: {
          Voornaam: a.voornaam,
          Achternaam: a.achternaam,
          Geboortedatum: a.geboortedatum,
          Adres: a.adres,
          Email: a.email,
          Telefoon: a.telefoon,
          "Helpen als": a.helpen,
        },
      }],
      typecast: true,
    }),
  });
  if (!res.ok) throw new Error(`Airtable ${res.status}: ${await res.text()}`);
  return "saved" as const;
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Ongeldige aanvraag." }, { status: 400 });
  }

  const a = {} as Aanmelding;
  for (const f of FIELDS) {
    const v = typeof body[f] === "string" ? body[f].trim().replace(/[\r\n]+/g, " ") : "";
    if (!v) return NextResponse.json({ error: "Vul alle verplichte velden in." }, { status: 400 });
    a[f] = v.slice(0, 500);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email)) {
    return NextResponse.json({ error: "Vul een geldig e-mailadres in." }, { status: 400 });
  }

  // De e-mail is leidend: lukt die niet, dan krijgt de bezoeker een foutmelding.
  let mail: "sent" | "skipped";
  try {
    mail = await sendMail(a);
  } catch (err) {
    console.error("Mail error", err);
    return NextResponse.json(
      { error: `Versturen is niet gelukt. Mail je aanmelding naar ${FALLBACK_EMAIL}.` },
      { status: 502 },
    );
  }

  let airtable: "saved" | "skipped" | "failed" = "skipped";
  try {
    airtable = await saveAirtable(a);
  } catch (err) {
    console.error("Airtable error", err);
    airtable = "failed";
  }

  if (mail === "skipped" && airtable !== "saved") {
    return NextResponse.json(
      { error: `Aanmelden is nog niet ingesteld. Mail je aanmelding naar ${FALLBACK_EMAIL}.` },
      { status: 503 },
    );
  }
  return NextResponse.json({ ok: true });
}
