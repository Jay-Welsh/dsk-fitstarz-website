import type { Metadata } from "next";
import LiveDataPage from "@/components/LiveDataPage";
import { liveData } from "@/lib/club";
import { getUitslagen } from "@/lib/sportlink";
export const metadata: Metadata = { title: "Uitslagen" };
export const revalidate = 900;
export default async function Page() {
  const matches = await getUitslagen();
  return <LiveDataPage kind="uitslagen" matches={matches} empty="Geen uitslagen in de afgelopen drie weken." eyebrow="Wedstrijden" title="Uit" gold="slagen" lead="De uitslagen van alle DSK-teams van de afgelopen drie weken." source={liveData.uitslagen} />;
}
