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

## Selectiedagen
Pagina `/selectiedagen` met poster, info en aanmeldformulier (ook op de homepage uitgelicht). Aanmeldingen gaan per mail naar
`AANMELDING_TO` (zelfde Gmail-instelling als het lidmaatschapsformulier). Data en tijden invullen in `lib/club.ts` → `selectiedagen.dates`.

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

## Sponsoren zelf beheren (bestuur)
Via een Google Sheet: welke sponsoren, links, en wie er **in de spotlight** staat (met eigen tekst).
Handleiding: [`docs/beheer/HANDLEIDING.md`](docs/beheer/HANDLEIDING.md). Sjabloon: `docs/beheer/sponsoren.csv`.
Zet de gepubliceerde CSV-link in Vercel als `SPONSOREN_CSV_URL`. Zonder sheet gebruikt de site de lijst in `lib/club.ts`.

## Sponsorlogo's
Gaan vanzelf: bij elke wijziging in de sponsorlijst (`lib/club.ts`) haalt de GitHub-actie *Sponsorlogo's ophalen* de logo's op,
eerst van hvvdsk.nl, anders van de website van de sponsor. Geen logo gevonden? Dan staat de naam in het blokje.
Eigen logo toevoegen: zet het bestand in `public/img/sponsors/` en zet `"<logoId>": "<bestandsnaam>"` in `lib/sponsor-logos.json`.

## Fotogalerij importeren van hvvdsk.nl
GitHub → tabblad **Actions** → *Fotogalerij importeren van hvvdsk.nl* → **Run workflow**.
De actie haalt alle foto's op (`public/img/galerij/`) en commit dat. Vercel deployt daarna vanzelf.
Lokaal kan het ook: `npm run import:sponsors` en `npm run import:gallery`. Opnieuw draaien haalt alleen nieuwe foto's op.

## KNVB-gegevens (programma, uitslagen, afgelastingen, standen)
Komen uit **Sportlink Club.Dataservice**, dezelfde bron als voetbal.nl.
1. Ledenadministratie: in Sportlink Club → Gebruikersbeheer → tabblad *Clubsite* staat de **client ID** (alleen als de module Club.Dataservice actief is).
2. Zet die in Vercel als `SPORTLINK_CLIENT_ID` en redeploy.
3. Open **`/api/sportlink-status`** op de live site. Daar zie je of de koppeling werkt, hoeveel wedstrijden er binnenkomen en welke teams wel/niet gekoppeld zijn.
4. Programma, Uitslagen, Afgelastingen, de homepage en elke teampagina (programma, uitslagen, stand) vullen zich dan automatisch; elke 15 minuten ververst.

Teams worden op naam gekoppeld (bijv. "DSK JO12-1"). Wijkt een naam af in Sportlink, zet dan `sportlinkTeamcode` bij dat team in `lib/club.ts`.
Zonder client ID tonen de pagina's de links naar hvvdsk.nl. Lokaal testen met voorbeelddata: `SPORTLINK_MOCK=1 npm run dev`.

## Nog te doen
- Sportlink client ID opvragen en in Vercel zetten (zie hierboven)
- Sponsoren zonder werkende website (`href: null` in `lib/club.ts`): De Nieuwe Meerpaal, Bonne Louise. Juiste link opvragen bij de sponsor.
- Even zelf aanklikken: Frame Elektrotechniek, Tandartspraktijk Kennemerland, Basis Bedrijfskleding (waren vanaf de testomgeving niet bereikbaar).
- Trainingstijden: teamnamen O9/O12/O13 komen van hvvdsk.nl; afstemmen op de JO-namen
- Privacyverklaring
