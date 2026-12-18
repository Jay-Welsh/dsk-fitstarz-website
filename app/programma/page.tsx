import type { Metadata } from "next";
import LiveDataPage from "@/components/LiveDataPage";
import { liveData } from "@/lib/club";
export const metadata: Metadata = { title: "Programma" };
export default function Page() {
  return <LiveDataPage eyebrow="Wedstrijden" title="Pro" gold="gramma" lead="Alle wedstrijden van DSK senioren en jeugd, met aftrap, veld en tegenstander." source={liveData.programma} />;
}
