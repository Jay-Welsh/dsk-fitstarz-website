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

## Sponsoren
Net als op hvvdsk.nl staan de sponsoren door de hele site: een sponsorbalk onderaan elke pagina, een uitgelichte sponsor op elke pagina (per pagina een andere) en het volledige overzicht op de homepage.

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
Op de site staat **jeugdopleiding@hvvdsk.nl**. Aanmeldingen via het formulier gaan rechtstreeks als e-mail naar **dskfitstarz.jeugdopleiding@gmail.com**, verstuurd via datzelfde Gmail-account.
Let op: stel bij de beheerder van het domein hvvdsk.nl een doorsturing in van jeugdopleiding@hvvdsk.nl naar de Gmail, anders komen mails van bezoekers aan dat adres niet aan.
Antwoorden op die mail gaat direct naar de aanmelder (reply-to).

Instellen in Vercel → Settings → Environment Variables:
1. Zet in het Gmail-account *Verificatie in 2 stappen* aan.
2. Maak een *app-wachtwoord* aan (Google-account → Beveiliging → App-wachtwoorden).
3. Vul `GMAIL_USER`, `GMAIL_APP_PASSWORD` en `AANMELDING_TO` in (zie `.env.example`) en redeploy.

Optioneel worden aanmeldingen ook in Airtable gezet (`AIRTABLE_*`).
Is er niets ingesteld, dan krijgt de bezoeker jeugdopleiding@hvvdsk.nl te zien en wordt er niets verstuurd.

## Foto's en sponsorlogo's importeren van hvvdsk.nl
GitHub → tabblad **Actions** → *Importeren van hvvdsk.nl (foto's + sponsorlogo's)* → **Run workflow**.
De actie haalt alle foto's en sponsorlogo's op (`public/img/galerij/`, `public/img/sponsors/`) en commit dat. Vercel deployt daarna vanzelf.
Lokaal kan het ook: `npm run import:sponsors` en `npm run import:gallery`. Opnieuw draaien haalt alleen nieuwe foto's op.

## Nog te doen
- KNVB-koppeling voor programma, uitslagen, afgelastingen en standen (nu linken die pagina's door naar hvvdsk.nl)
- Sponsoren zonder werkende website (`href: null` in `lib/club.ts`): Frame Elektrotechniek, Kennemerland, Basis Bedrijfskleding, De Nieuwe Meerpaal, Bonne Louise. Juiste link opvragen bij de sponsor.
- Trainingstijden: teamnamen O9/O12/O13 komen van hvvdsk.nl; afstemmen op de JO-namen
- Privacyverklaring
