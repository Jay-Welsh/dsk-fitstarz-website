// Alle clubinformatie op één plek. Pas hier aan; de pagina's lezen alles hieruit.
// Bron: hvvdsk.nl (december 2026) + DSK Fitstarz-mockup. Waarden tussen [haken] nog invullen.

export const club = {
  name: "DSK Fitstarz",
  shortName: "DSK",
  tagline: "Door Samenspel Kampioen", // eerste tagline (DSK)
  fitstarzTagline: "Powerful beyond measure", // tweede tagline (Fitstarz)
  fitstarzUrl: "https://fitstarz.academyos.nl", // website van Fitstarz (aanpassen naar definitief domein)
  subtitle: "Voetbalclub Haarlem-Oost",
  founded: "MMXXII",
  season: "2026/2027",
  location: {
    park: "Sportpark DSK",
    street: "Jac. van Looystraat 29A",
    city: "2032 ZA Haarlem",
    parking: "[Gratis bij het sportpark]",
    transit: "[Bushalte + lijn]",
    canteen: "[Openingstijden kantine]",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jac.+van+Looystraat+29A+2032+ZA+Haarlem",
  },
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/hvvdsk/" },
  ],
  legal: "© 2026 Voetbalvereniging DSK · KvK [NUMMER]",
};

export const contacts = [
  { role: "Voorzitter", email: "voorzitter@hvvdsk.nl" },
  { role: "Secretaris", email: "secretaris@hvvdsk.nl" },
  { role: "Penningmeester", email: "penningmeester@hvvdsk.nl" },
  { role: "Jeugdopleiding", email: "jeugdopleiding@hvvdsk.nl" },
  { role: "Jeugdbestuur", email: "jeugd@hvvdsk.nl" },
  { role: "Kantinezaken", email: "kantine@hvvdsk.nl" },
  { role: "Sponsorzaken", email: "sponsoring@hvvdsk.nl" },
  { role: "Vertrouwenspersoon", email: "vertrouwenspersoon@hvvdsk.nl" },
  { role: "Secretaris zaalvoetbal", email: "zaal@hvvdsk.nl" },
];

// hv = paginanummers op hvvdsk.nl voor [competitie, beker, uitslagen & programma] (tot de KNVB-koppeling er is)
// sportlinkTeamcode: optioneel; alleen nodig als de teamnaam in Sportlink afwijkt van `name`.
export type Team = { slug: string; name: string; category: "Senioren" | "Jeugd"; trainer?: string; hv: [number, number, number]; sportlinkTeamcode?: string };

export const teamLinks = (t: Team) => [
  { label: "Competitie", href: `https://www.hvvdsk.nl/${t.hv[0]}/competitie/` },
  { label: "Beker", href: `https://www.hvvdsk.nl/${t.hv[1]}/beker/` },
  { label: "Uitslagen & programma", href: `https://www.hvvdsk.nl/${t.hv[2]}/uitslagen--programma/` },
];

export const teams: Team[] = [
  { slug: "dsk-1", name: "DSK 1", category: "Senioren", hv: [395, 396, 400] },
  { slug: "dsk-2", name: "DSK 2", category: "Senioren", hv: [397, 398, 399] },
  { slug: "dsk-3", name: "DSK 3", category: "Senioren", hv: [390, 391, 401] },
  { slug: "jo17-1", name: "DSK JO17-1", category: "Jeugd", hv: [473, 474, 475] },
  { slug: "jo14-1", name: "DSK JO14-1", category: "Jeugd", hv: [479, 480, 481] },
  { slug: "jo13-1", name: "DSK JO13-1", category: "Jeugd", hv: [455, 456, 457] },
  { slug: "jo12-1", name: "DSK JO12-1", category: "Jeugd", hv: [433, 458, 434] },
  { slug: "jo12-2", name: "DSK JO12-2", category: "Jeugd", hv: [469, 470, 471] },
  { slug: "jo11-1", name: "DSK JO11-1", category: "Jeugd", hv: [435, 459, 436] },
  { slug: "jo10-1", name: "DSK JO10-1", category: "Jeugd", hv: [437, 460, 438] },
  { slug: "jo8-1", name: "DSK JO8-1", category: "Jeugd", hv: [482, 483, 484] },
  { slug: "mo13-1", name: "DSK MO13-1", category: "Jeugd", hv: [464, 465, 466] },
];

// Overgenomen van hvvdsk.nl/207/trainingstijden (teamnamen zoals daar vermeld).
export const trainingTimes = [
  { day: "Maandag", team: "DSK O9-1", time: "17.00 – 18.00" },
  { day: "Maandag", team: "DSK O12-1", time: "17.00 – 18.00" },
  { day: "Maandag", team: "DSK O13-1", time: "18.00 – 19.30" },
  { day: "Dinsdag", team: "DSK 1", time: "20.00 – 22.00" },
  { day: "Dinsdag", team: "DSK 2", time: "20.00 – 22.00" },
  { day: "Woensdag", team: "DSK O9-1", time: "17.00 – 18.00" },
  { day: "Woensdag", team: "DSK O12-1", time: "17.00 – 18.00" },
  { day: "Woensdag", team: "DSK O13-1", time: "18.00 – 19.30" },
  { day: "Donderdag", team: "DSK 1", time: "20.00 – 22.00" },
  { day: "Donderdag", team: "DSK 2", time: "20.00 – 22.00" },
];

// DSK = "Door Samenspel Kampioen". Kernwaarden gebaseerd op het Statuut normen en waarden en de Gedragscode DSK (zie /bestanden).
export const kernwaarden = [
  { title: "Samenspel", text: "Het zit in onze naam: Door Samenspel Kampioen. We winnen en verliezen als team." },
  { title: "Respect", text: "Voor iedereen: medespelers, tegenstanders, trainers, scheidsrechters en bezoekers. Geen geweld, geen discriminatie." },
  { title: "Sportiviteit", text: "Fair play, beslissingen van de scheidsrechter accepteren en als ambassadeur laten zien waar DSK voor staat." },
  { title: "Gelijke kansen", text: "Iedere speler krijgt dezelfde kansen en ongeveer evenveel speeltijd. Ouders moedigen positief aan." },
  { title: "Verantwoordelijkheid", text: "Voor je team en de club: aanspreekbaar op gedrag, zuinig op spullen en kleedkamers netjes." },
  { title: "Voel je welkom", text: "DSK draait op vrijwilligers. We waarderen iedereen die helpt, en wie wil helpen is welkom." },
];

export const clubverhaal = {
  title: "Ruim 100 jaar DSK",
  text: [
    "Al meer dan een eeuw voetballen jong en oud in Haarlem-Oost bij DSK: Door Samenspel Kampioen.",
    "Begin 2023 stond de club voor de keuze: stoppen, of met nieuwe energie een doorstart maken. Samen met de leden, de gemeente Haarlem, Sport Support en de KNVB koos DSK voor de doorstart, met een sterker bestuur, een duidelijke organisatie en nieuwe partners.",
    "Nu zet DSK de volgende stap. Met Fitstarz als partner komt er een nieuwe dynamiek in de club: alle teams trainen volgens de Fitstarz Training DNA Method™, zodat elke speler zich kan blijven ontwikkelen.",
  ],
};

// Selectiedagen (van de poster). Data zelf invullen zodra ze bekend zijn.
export const selectiedagen = {
  ages: "U7 t/m U15",
  categories: ["U7", "U8", "U9", "U10", "U11", "U12", "U13", "U14", "U15"],
  start: "Maart 2027",
  count: "4 selectiedagen",
  countSub: "4 zondagen",
  growth: "Doorgroei",
  growthSub: "per selectiedag",
  forSeason: "seizoen 2027–2028",
  dates: [] as { label: string; date: string; time?: string }[], // bijv. { label: "Selectiedag 1", date: "Zondag 7 maart 2027", time: "10.00 – 12.00" }
};

export const method = [
  { n: "01", title: "Techniek & spelinzicht", text: "Balbeheersing, positiespel en beslissingen nemen onder druk, per leeftijdsgroep opgebouwd." },
  { n: "02", title: "Fysiek & snelheid", text: "Sprint-, kracht- en stabiliteitstraining van Fitstarz, veilig afgestemd op groeiende spelers." },
  { n: "03", title: "Plezier & ontwikkeling", text: "Elke training is opgebouwd per leeftijdsgroep, zodat iedere speler met plezier beter wordt." },
];

// Sponsoren van hvvdsk.nl (zelfde volgorde als de sponsorbalk daar). Links gecontroleerd op 18-12-2026.
// logoId = nummer van het logo bij VoetbalAssist; de import-actie zet het in public/img/sponsors/<logoId>.png.
// href: null = geen werkende website gevonden; dan tonen we het logo zonder link.
export type Sponsor = { name: string; href: string | null; logoId: number; note?: string };

export const sponsors: Sponsor[] = [
  { name: "H. van den Boogaard", href: "https://hvdboogaard.com/", logoId: 44 },
  { name: "The Family Bar Fuengirola", href: "https://www.facebook.com/thefamilybarfuengirola/", logoId: 38 },
  { name: "Magic Movers", href: "https://magicmovers.nl/", logoId: 42 },
  { name: "Mampaey", href: "https://www.mampaey.nl/home.html", logoId: 41 },
  { name: "Frame Elektrotechniek", href: "http://frameelektrotechniek.nl/", logoId: 24, note: "link van hvvdsk.nl; was vanaf onze testomgeving niet bereikbaar" },
  { name: "Trampolineland", href: "https://trampolineland.nl/", logoId: 23 },
  { name: "Albert Heijn Vos", href: "https://www.ah-vos.nl/", logoId: 21 },
  { name: "De Nieuwe Meerpaal", href: null, logoId: 47, note: "denieuwemeerpaal.nl stuurt door naar een ander bedrijf" },
  { name: "Device Europe", href: "https://www.globalassetservices.eu/", logoId: 45 },
  { name: "Tandartspraktijk Kennemerland", href: "https://www.kennemerland.nl/", logoId: 39, note: "eigen domein (bevestigd); was vanaf onze testomgeving niet bereikbaar" },
  { name: "Fons Hof", href: "https://fonshof.nl/", logoId: 46 },
  { name: "Montagebedrijf Van Waveren", href: "https://montagebedrijfvanwaveren.nl/", logoId: 25 },
  { name: "Basis Bedrijfskleding", href: "https://basisbedrijfskleding.nl/", logoId: 49, note: "link van hvvdsk.nl; was vanaf onze testomgeving niet bereikbaar" },
  { name: "Pannenkoekenparadijs Haarlem", href: "https://www.pannenkoekenparadijs.nl/", logoId: 22 },
  { name: "Gevelbedrijf D. Smit", href: "https://www.oozo.nl/bedrijven/haarlem/2560530/gevel-onderhoudsbedrijf-d-smit", logoId: 50 },
  { name: "Knoef Schoonmaakservice", href: "https://knoefschoonmaakservice.nl/", logoId: 43 },
  { name: "Bonne Louise", href: null, logoId: 48, note: "bonne-louise.nl is een geparkeerd domein" },
  // Multimassage Haarlem (logo 40) bewust weggelaten: link geeft 404 en de site is niet geschikt voor een jeugdclub.
];

// hvvdsk.nl/365/contributie-2025-2026
export const contributie = {
  season: "2025/2026",
  rows: [
    { years: "2006 en eerder", amount: "€ 275,00" },
    { years: "2007", amount: "€ 210,00" },
    { years: "2008", amount: "€ 200,00" },
    { years: "2009", amount: "€ 200,00" },
    { years: "2010", amount: "€ 190,00" },
    { years: "2011", amount: "€ 190,00" },
    { years: "2012", amount: "€ 180,00" },
    { years: "2013", amount: "€ 180,00" },
    { years: "2014", amount: "€ 170,00" },
    { years: "2015 en later", amount: "€ 170,00" },
  ],
};

// hvvdsk.nl/274/huisregels
export const huisregels = [
  "Heb respect voor iedereen op het sportpark en in de kantine.",
  "Niet schelden, beledigen of discrimineren.",
  "Speel sportief en gedraag je correct: plezier staat voorop.",
  "Blijf van anderen en van andermans spullen af.",
  "Laat velden, kleedkamers en kantine schoon en netjes achter.",
  "Bezoekers en gebruikers bezorgen anderen geen overlast.",
  "Accepteer de beslissingen van scheidsrechters en clubfunctionarissen.",
  "Bij problemen: neem contact op met leiders, trainers of bestuursleden.",
  "Houd je aan de wet en aan de regels van de club en de KNVB.",
  "Gedraag je zo dat jij en anderen trots kunnen zijn op de club.",
];

// hvvdsk.nl/275/bestanden
export const bestanden = [
  { title: "Gedragscode DSK", href: "https://website.storage/Data/DSK/RTE/Bestanden/MenuItem/275/Gedragscode_DSK.pdf" },
  { title: "Statuut normen en waarden", href: "https://website.storage/Data/DSK/RTE/Bestanden/MenuItem/275/Statuut_normen_en_waarden.pdf" },
  { title: "Brochure aanpak risicowedstrijden", href: "https://website.storage/Data/DSK/RTE/Bestanden/MenuItem/275/Brochure_Aanpak_Risicowedstrijden_.pdf" },
];

// Vrijwilligersvraag uit het aanmeldformulier op hvvdsk.nl/448/aanmelden
export const helpOptions = [
  "Aanspreekpunt voor tegenstander en scheidsrechter bij wedstrijden",
  "Helpen bij wedstrijden (limonade, kleedkamers)",
  "Helpen achter de bar in de kantine",
  "Training geven of helpen bij trainingen",
  "Ondersteunen van de activiteiten- of jeugdcommissie",
  "Geen interesse",
];

// Uitslagen, programma en afgelastingen komen uit de KNVB-data. Tot de koppeling er is, linken we naar de huidige pagina's.
export const liveData = {
  programma: "https://www.hvvdsk.nl/251/programma/",
  uitslagen: "https://www.hvvdsk.nl/113/uitslagen/",
  afgelastingen: "https://www.hvvdsk.nl/57/afgelastingen/",
  fotogalerij: "https://www.hvvdsk.nl/170/fotogalerij/",
};

export type NavItem = { href: string; label: string } | { label: string; children: { href: string; label: string }[] };

export const nav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/teams", label: "Teams" },
  { label: "Wedstrijden", children: [
    { href: "/programma", label: "Programma" },
    { href: "/uitslagen", label: "Uitslagen" },
    { href: "/afgelastingen", label: "Afgelastingen" },
  ] },
  { href: "/trainingstijden", label: "Trainingstijden" },
  { href: "/selectiedagen", label: "Selectiedagen" },
  { label: "Club", children: [
    { href: "/contributie", label: "Contributie 2025/2026" },
    { href: "/huisregels", label: "Huisregels" },
    { href: "/bestanden", label: "Bestanden" },
    { href: "/fotogalerij", label: "Fotogalerij" },
  ] },
  { href: "/contact", label: "Contact" },
];

export const footerNav = [
  { title: "Wedstrijden", links: [["/teams", "Teams"], ["/programma", "Programma"], ["/uitslagen", "Uitslagen"], ["/afgelastingen", "Afgelastingen"]] },
  { title: "Club", links: [["/trainingstijden", "Trainingstijden"], ["/contributie", "Contributie"], ["/huisregels", "Huisregels"], ["/bestanden", "Bestanden"]] },
  { title: "Contact", links: [["/selectiedagen", "Selectiedagen"], ["/fotogalerij", "Fotogalerij"], ["/contact", "Contact"], ["/aanmelden", "Aanmelden"]] },
] as const;
