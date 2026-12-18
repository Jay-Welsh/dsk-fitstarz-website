// Alle clubinformatie op één plek. Pas hier aan; de pagina's lezen alles hieruit.
// Bron: hvvdsk.nl (december 2026) + DSK Fitstarz-mockup. Waarden tussen [haken] nog invullen.

export const club = {
  name: "DSK Fitstarz",
  shortName: "DSK",
  tagline: "Powerful beyond measure",
  subtitle: "Voetbalclub Haarlem-Oost",
  founded: "MMXXII",
  season: "2026/2027",
  location: {
    park: "Sportpark [NAAM]",
    street: "[Straat + huisnummer]",
    city: "[Postcode] Haarlem",
    parking: "[Gratis bij het sportpark]",
    transit: "[Bushalte + lijn]",
    canteen: "[Openingstijden kantine]",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Haarlem-Oost",
  },
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/hvvdsk/" },
    { label: "Instagram", href: "[INSTAGRAM-URL]" },
  ],
  legal: "© 2026 Voetbalvereniging DSK · KvK [NUMMER]",
};

export const contacts = [
  { role: "Voorzitter", email: "voorzitter@hvvdsk.nl" },
  { role: "Secretaris", email: "secretaris@hvvdsk.nl" },
  { role: "Penningmeester", email: "penningmeester@hvvdsk.nl" },
  { role: "Jeugdopleiding", email: "dskfitstarz.jeugdopleiding@gmail.com" },
  { role: "Jeugdbestuur", email: "jeugd@hvvdsk.nl" },
  { role: "Kantinezaken", email: "kantine@hvvdsk.nl" },
  { role: "Sponsorzaken", email: "[sponsoring@hvvdsk.nl]" },
  { role: "Vertrouwenspersoon", email: "[vertrouwenspersoon@hvvdsk.nl]" },
  { role: "Secretaris zaalvoetbal", email: "[zaal@hvvdsk.nl]" },
];

export type Team = { slug: string; name: string; category: "Senioren" | "Jeugd"; trainer?: string };

export const teams: Team[] = [
  { slug: "dsk-1", name: "DSK 1", category: "Senioren" },
  { slug: "dsk-2", name: "DSK 2", category: "Senioren" },
  { slug: "dsk-3", name: "DSK 3", category: "Senioren" },
  { slug: "jo17-1", name: "DSK JO17-1", category: "Jeugd" },
  { slug: "jo14-1", name: "DSK JO14-1", category: "Jeugd" },
  { slug: "jo13-1", name: "DSK JO13-1", category: "Jeugd" },
  { slug: "jo12-1", name: "DSK JO12-1", category: "Jeugd" },
  { slug: "jo12-2", name: "DSK JO12-2", category: "Jeugd" },
  { slug: "jo11-1", name: "DSK JO11-1", category: "Jeugd" },
  { slug: "jo10-1", name: "DSK JO10-1", category: "Jeugd" },
  { slug: "jo8-1", name: "DSK JO8-1", category: "Jeugd" },
  { slug: "mo13-1", name: "DSK MO13-1", category: "Jeugd" },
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

export const method = [
  { n: "01", title: "Techniek & spelinzicht", text: "Balbeheersing, positiespel en beslissingen nemen onder druk, per leeftijdsgroep opgebouwd." },
  { n: "02", title: "Fysiek & snelheid", text: "Sprint-, kracht- en stabiliteitstraining van Fitstarz, veilig afgestemd op groeiende spelers." },
  { n: "03", title: "Wedstrijdanalyse", text: "Video en gameplan voor elke wedstrijd: tegenstander, speelwijze, standaardsituaties en doelen." },
  { n: "04", title: "Spelersvolgsysteem", text: "Testresultaten en voortgang per speler in de app, inzichtelijk voor speler, ouder en trainer." },
];

// Sponsoren zoals gelinkt op hvvdsk.nl — namen afgeleid van de domeinen, graag controleren.
export const sponsors = [
  { name: "Trampolineland", href: "https://www.trampolineland.nl" },
  { name: "Bonne Louise", href: "https://www.bonne-louise.nl" },
  { name: "Kennemerland", href: "https://www.kennemerland.nl" },
  { name: "Magic Movers", href: "https://www.magicmovers.nl" },
  { name: "Knoef Schoonmaakservice", href: "https://www.knoefschoonmaakservice.nl" },
  { name: "Fonshof", href: "https://www.fonshof.nl" },
  { name: "Frame Elektrotechniek", href: "https://www.frameelektrotechniek.nl" },
  { name: "Montagebedrijf Van Waveren", href: "https://www.montagebedrijfvanwaveren.nl" },
  { name: "De Nieuwe Meerpaal", href: "https://www.denieuwemeerpaal.nl" },
  { name: "H. v.d. Boogaard", href: "https://www.hvdboogaard.com" },
  { name: "AH Vos", href: "https://www.ah-vos.nl" },
  { name: "Multimassage Haarlem", href: "https://www.multimassage-haarlem.nl" },
  { name: "Basis Bedrijfskleding", href: "https://www.basisbedrijfskleding.nl" },
  { name: "Global Asset Services", href: "https://www.globalassetservices.eu" },
  { name: "Pannenkoekenparadijs", href: "https://www.pannenkoekenparadijs.nl" },
  { name: "Mampaey", href: "https://www.mampaey.nl" },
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

export const nav = [
  { href: "/", label: "Home" },
  { href: "/teams", label: "Teams" },
  { href: "/programma", label: "Programma" },
  { href: "/uitslagen", label: "Uitslagen" },
  { href: "/afgelastingen", label: "Afgelastingen" },
  { href: "/trainingstijden", label: "Trainingstijden" },
  { href: "/contact", label: "Contact" },
];

export const footerNav = [
  { title: "Wedstrijden", links: [["/teams", "Teams"], ["/programma", "Programma"], ["/uitslagen", "Uitslagen"], ["/afgelastingen", "Afgelastingen"]] },
  { title: "Club", links: [["/trainingstijden", "Trainingstijden"], ["/contributie", "Contributie"], ["/huisregels", "Huisregels"], ["/bestanden", "Bestanden"]] },
  { title: "Contact", links: [["/fotogalerij", "Fotogalerij"], ["/contact", "Contact"], ["/aanmelden", "Aanmelden"]] },
] as const;
