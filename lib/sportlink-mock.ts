// Voorbeeldgegevens om de pagina's te testen zonder client ID: zet SPORTLINK_MOCK=1 (alleen lokaal).
// Velden volgen de Club.Dataservice-documentatie; namen van tegenstanders zijn verzonnen.
type Row = Record<string, unknown>;

const day = (offset: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
};

const teamsRows: Row[] = [
  { teamcode: "1001", poulecode: "P1", teamnaam: "DSK 1", competitienaam: "4e klasse E" },
  { teamcode: "1012", poulecode: "P12", teamnaam: "DSK JO12-1", competitienaam: "JO12 3e klasse" },
];

const programma: Row[] = [
  { wedstrijdcode: "A1", kaledatum: day(1), aanvangstijd: "14:30", thuisteam: "DSK 1", uitteam: "Voorbeeld FC 1", teamnaam: "DSK 1", competitie: "Competitie", accommodatie: "Sportpark DSK", veld: "Veld 1", status: "" },
  { wedstrijdcode: "A2", kaledatum: day(1), aanvangstijd: "09:00", thuisteam: "Testclub JO12-2", uitteam: "DSK JO12-1", teamnaam: "DSK JO12-1", competitie: "Competitie", accommodatie: "Sportpark Testclub", veld: "Veld 3", status: "" },
  { wedstrijdcode: "A3", kaledatum: day(8), aanvangstijd: "12:00", thuisteam: "DSK JO12-1", uitteam: "Proefclub JO12-1", teamnaam: "DSK JO12-1", competitie: "Beker", accommodatie: "Sportpark DSK", veld: "Veld 2", status: "" },
];

const uitslagen: Row[] = [
  { wedstrijdcode: "U1", kaledatum: day(-6), aanvangstijd: "14:30", thuisteam: "DSK 1", uitteam: "Oefenclub 1", uitslag: "3 - 1", competitienaam: "Competitie" },
  { wedstrijdcode: "U2", kaledatum: day(-6), aanvangstijd: "10:00", thuisteam: "Proefclub JO12-1", uitteam: "DSK JO12-1", uitslag: "2 - 2", competitienaam: "Competitie" },
];

const stand: Row[] = [
  { positie: 1, teamnaam: "DSK 1", gespeeldewedstrijden: 10, gewonnen: 8, gelijk: 1, verloren: 1, doelpuntenvoor: 28, doelpuntentegen: 9, doelsaldo: 19, punten: 25, eigenteam: "true" },
  { positie: 2, teamnaam: "Voorbeeld FC 1", gespeeldewedstrijden: 10, gewonnen: 7, gelijk: 1, verloren: 2, doelpuntenvoor: 22, doelpuntentegen: 12, doelsaldo: 10, punten: 22, eigenteam: "false" },
];

export function mock(article: string, params: Record<string, string | number>): Row[] {
  const tc = params.teamcode ? String(params.teamcode) : null;
  const team = tc ? teamsRows.find((t) => t.teamcode === tc)?.teamnaam : null;
  const byTeam = (rows: Row[]) => (team ? rows.filter((r) => r.thuisteam === team || r.uitteam === team) : rows);
  switch (article) {
    case "teams": return teamsRows;
    case "programma": return byTeam(programma);
    case "uitslagen": return byTeam(uitslagen);
    case "afgelastingen": return [];
    case "poulestand": return stand;
    default: return [];
  }
}
