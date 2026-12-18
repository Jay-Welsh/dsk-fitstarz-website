import type { Metadata } from "next";
import LiveDataPage from "@/components/LiveDataPage";
import { liveData } from "@/lib/club";
import { getAfgelastingen } from "@/lib/sportlink";
export const metadata: Metadata = { title: "Afgelastingen" };
export const revalidate = 900;
export default async function Page() {
  const matches = await getAfgelastingen();
  return <LiveDataPage kind="afgelastingen" matches={matches} empty="Er zijn op dit moment geen afgelastingen. Alles gaat door!" eyebrow="Wedstrijden" title="Afgel" gold="astingen" lead="Gaat het door? Hier zie je welke wedstrijden zijn afgelast." source={liveData.afgelastingen} />;
}
