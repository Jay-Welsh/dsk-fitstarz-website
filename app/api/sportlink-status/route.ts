// Controle van de Sportlink-koppeling: open /api/sportlink-status na het instellen van SPORTLINK_CLIENT_ID.
// Toont alleen aantallen en teamnamen (openbare gegevens), nooit de client ID.
import { NextResponse } from "next/server";
import { teams } from "@/lib/club";
import { sportlinkEnabled, getSportlinkTeams, getProgramma, getUitslagen, getAfgelastingen, normTeamName } from "@/lib/sportlink";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!sportlinkEnabled()) {
    return NextResponse.json({ ok: false, melding: "SPORTLINK_CLIENT_ID is niet ingesteld in Vercel (of er is nog niet opnieuw gedeployed)." });
  }
  const [slTeams, programma, uitslagen, afgelastingen] = await Promise.all([
    getSportlinkTeams(), getProgramma(), getUitslagen(), getAfgelastingen(),
  ]);
  if (!slTeams) {
    return NextResponse.json({ ok: false, melding: "Sportlink antwoordt niet of de client ID klopt niet. Controleer de ID in Sportlink Club → Gebruikersbeheer → Clubsite." });
  }
  const gekoppeld = teams.map((t) => {
    const hits = t.sportlinkTeamcode
      ? slTeams.filter((s) => s.teamcode === t.sportlinkTeamcode)
      : slTeams.filter((s) => normTeamName(s.teamnaam) === normTeamName(t.name));
    return { site: t.name, sportlink: hits.map((h) => `${h.teamnaam} (teamcode ${h.teamcode}, ${h.competitie})`) };
  });
  const gebruikteCodes = new Set(gekoppeld.flatMap((g) => g.sportlink.map((x) => x.match(/teamcode (\w+)/)?.[1])));
  return NextResponse.json({
    ok: true,
    aantallen: { teamsInSportlink: slTeams.length, programma: programma?.length ?? null, uitslagen: uitslagen?.length ?? null, afgelastingen: afgelastingen?.length ?? null },
    teamsZonderKoppeling: gekoppeld.filter((g) => g.sportlink.length === 0).map((g) => g.site),
    sportlinkTeamsNietOpSite: [...new Map(slTeams.filter((s) => !gebruikteCodes.has(s.teamcode)).map((s) => [s.teamcode, `${s.teamnaam} (teamcode ${s.teamcode})`])).values()],
    gekoppeld,
    voorbeeldWedstrijd: programma?.[0] ?? uitslagen?.[0] ?? null,
  });
}
