import { NextResponse } from "next/server";
import { sendFormMail, field, isEmail, PUBLIC_EMAIL } from "@/lib/mail";
import { selectiedagen } from "@/lib/club";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "Ongeldige aanvraag." }, { status: 400 });

  const v = {
    voornaam: field(body, "voornaam", 80),
    achternaam: field(body, "achternaam", 80),
    geboortedatum: field(body, "geboortedatum", 20),
    categorie: field(body, "categorie", 10),
    club: field(body, "club", 120),
    positie: field(body, "positie", 60),
    ouder: field(body, "ouder", 120),
    email: field(body, "email", 160),
    telefoon: field(body, "telefoon", 40),
    opmerking: field(body, "opmerking", 600),
  };
  const toestemming = body.toestemming === "on" || body.toestemming === true;

  if (!v.voornaam || !v.achternaam || !v.geboortedatum || !v.categorie || !v.ouder || !v.email || !v.telefoon) {
    return NextResponse.json({ error: "Vul alle verplichte velden in." }, { status: 400 });
  }
  if (!isEmail(v.email)) return NextResponse.json({ error: "Vul een geldig e-mailadres in." }, { status: 400 });
  if (!selectiedagen.categories.includes(v.categorie)) return NextResponse.json({ error: "Kies een leeftijdscategorie." }, { status: 400 });
  if (!toestemming) return NextResponse.json({ error: "Geef toestemming om de gegevens te gebruiken voor de selectiedagen." }, { status: 400 });

  try {
    const r = await sendFormMail({
      subject: `Aanmelding selectiedagen (${v.categorie}): ${v.voornaam} ${v.achternaam}`,
      intro: `Nieuwe aanmelding voor de selectiedagen DSK Fitstarz (${selectiedagen.ages}, ${selectiedagen.forSeason}).`,
      replyTo: v.email,
      fields: [
        ["Speler", `${v.voornaam} ${v.achternaam}`],
        ["Geboortedatum", v.geboortedatum],
        ["Leeftijdscategorie", v.categorie],
        ["Huidige club", v.club],
        ["Voorkeurspositie", v.positie],
        ["Ouder/verzorger", v.ouder],
        ["E-mail", v.email],
        ["Telefoon", v.telefoon],
        ["Opmerking", v.opmerking],
        ["Toestemming gegevens", "ja"],
      ],
    });
    if (r === "skipped") {
      return NextResponse.json({ error: `Aanmelden is nog niet ingesteld. Mail je aanmelding naar ${PUBLIC_EMAIL}.` }, { status: 503 });
    }
  } catch (e) {
    console.error("Mail error", e);
    return NextResponse.json({ error: `Versturen is niet gelukt. Mail je aanmelding naar ${PUBLIC_EMAIL}.` }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
