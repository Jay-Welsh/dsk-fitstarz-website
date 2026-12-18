# DSK Fitstarz — website

Clubsite van DSK Fitstarz (Voetbalclub Haarlem-Oost). Zelfde pagina's als hvvdsk.nl, in de zwart-gouden DSK Fitstarz-stijl.
Next.js (App Router) + TypeScript, geen UI-framework. Klaar voor Vercel.

## Pagina's (1-op-1 met hvvdsk.nl)
| hvvdsk.nl | Nieuwe route |
|---|---|
| Home | `/` |
| Teams (senioren + jeugd, per team competitie/beker/programma) | `/teams`, `/teams/[team]` |
| Programma / Uitslagen / Afgelastingen | `/programma`, `/uitslagen`, `/afgelastingen` |
| Trainingstijden | `/trainingstijden` |
| Contributie 2025/2026 | `/contributie` |
| Huisregels | `/huisregels` |
| Bestanden | `/bestanden` |
| Fotogalerij | `/fotogalerij` |
| Contact | `/contact` |
| Aanmelden | `/aanmelden` (+ API `/api/aanmelden`) |

## Inhoud aanpassen
Alle clubinformatie staat in **`lib/club.ts`**: teams, trainingstijden, contributie, huisregels, contacten, sponsoren, bestanden.
Alles tussen `[haken]` moet nog ingevuld worden (sportpark, adres, KvK, trainers, Instagram).
Logo: `public/img/logo-dsk-fitstarz.png`.

## Lokaal draaien
```bash
npm install
npm run dev     # http://localhost:3000
```

## Op GitHub zetten en koppelen aan Vercel
```bash
# maak op github.com een lege repo aan, bijv. dsk-fitstarz-website (zonder README)
git init -b main
git add -A
git commit -m "DSK Fitstarz website"
git remote add origin git@github.com:<account>/dsk-fitstarz-website.git
git push -u origin main
```
Vercel → Add New Project → importeer de repo → Framework: Next.js → Deploy.
Zet daarna in Vercel → Settings → Environment Variables de waarden uit `.env.example`.

## Aanmeldformulier
Schrijft naar Airtable (tabel `Aanmeldingen`, velden: Voornaam, Achternaam, Geboortedatum, Adres, Email, Telefoon, Helpen als).
Zonder Airtable-variabelen krijgt de bezoeker een melding om te mailen naar secretaris@hvvdsk.nl. Er wordt dan niets opgeslagen.

## Nog te doen
- KNVB-koppeling voor programma, uitslagen, afgelastingen en standen (nu linken die pagina's door naar hvvdsk.nl)
- Fotoalbums overzetten naar `public/img/galerij/`
- Sponsorlogo's toevoegen (nu namen, afgeleid van de links op hvvdsk.nl; graag controleren)
- Trainingstijden: teamnamen O9/O12/O13 komen van hvvdsk.nl; afstemmen op de JO-namen
- Privacyverklaring
