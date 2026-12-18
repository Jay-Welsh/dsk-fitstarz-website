# Sponsoren beheren — handleiding voor het bestuur

De sponsoren op de website (sponsorbalk, overzicht en **sponsor in de spotlight**) komen uit één Google Sheet.
Pas je de sheet aan, dan staat het **binnen ongeveer 5 minuten** op de site. Je hoeft niemand te bellen.

## De sheet
Eén rij per sponsor. De kolommen:

| Kolom | Wat vul je in | Voorbeeld |
|---|---|---|
| **Naam** | Naam van de sponsor (verplicht) | Albert Heijn Vos |
| **Website** | Link naar de site van de sponsor. Leeg = geen link | www.ah-vos.nl |
| **Logo** | Alleen nodig voor een *nieuwe* sponsor: een openbare link naar het logo (png/jpg). Leeg = het bekende logo | https://…/logo.png |
| **Actief** | `nee` = sponsor tijdelijk verbergen. Leeg of `ja` = tonen | ja |
| **Spotlight** | `ja` = deze sponsor wordt uitgelicht op de homepage en op alle pagina's | ja |
| **Spotlight tekst** | Korte zin bij de spotlight (max. ±160 tekens) | 10% korting voor DSK-leden |
| **Volgorde** | Getal; lager staat eerder | 1 |

## Veelvoorkomende taken
- **Sponsor in de spotlight wisselen:** zet bij de oude sponsor `nee` en bij de nieuwe `ja` in de kolom Spotlight.
  Meerdere op `ja`? Dan wisselen ze elkaar af per pagina. Niemand op `ja`? Dan wisselen alle sponsoren af.
- **Nieuwe sponsor:** nieuwe rij onderaan. Heb je geen logo-link? Laat Logo leeg; dan staat de naam netjes in een blokje
  (een logo kan later altijd nog).
- **Sponsor stopt:** zet Actief op `nee` (of verwijder de rij).
- **Link kapot:** pas de Website-kolom aan.

## Iets klopt niet?
Laat de rijen staan zoals ze zijn en neem contact op met de websitebeheerder. Gaat er iets mis met de sheet,
dan toont de site automatisch de laatst bekende sponsorlijst — de website gaat nooit stuk door de sheet.

---
**Eenmalige installatie (websitebeheerder):** importeer `docs/beheer/sponsoren.csv` in een nieuwe Google Sheet
(tabblad *Sponsoren*), deel die met het bestuur (Bewerker), en kies **Bestand → Delen → Publiceren op internet →
tabblad Sponsoren → Door komma's gescheiden waarden (.csv)**. Zet die link in Vercel als `SPONSOREN_CSV_URL` en redeploy.
