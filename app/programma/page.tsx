import type { Metadata } from "next";
import LiveDataPage from "@/components/LiveDataPage";
import { liveData } from "@/lib/club";
import { getProgramma } from "@/lib/sportlink";
export const metadata: Metadata = { title: "Programma" };
export const revalidate = 900;
export default async function Page() {
  const matches = await getProgramma();
  return <LiveDataPage kind="programma" matches={matches} empty="Er staan de komende vier weken geen wedstrijden gepland." eyebrow="Wedstrijden" title="Pro" gold="gramma" lead="Alle wedstrijden van DSK senioren en jeugd voor de komende vier weken." source={liveData.programma} />;
}
