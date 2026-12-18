import type { Metadata } from "next";
import LiveDataPage from "@/components/LiveDataPage";
import { liveData } from "@/lib/club";
export const metadata: Metadata = { title: "Afgelastingen" };
export default function Page() {
  return <LiveDataPage eyebrow="Wedstrijden" title="Afgel" gold="astingen" lead="Gaat het door? Hier zie je welke wedstrijden en trainingen zijn afgelast." source={liveData.afgelastingen} />;
}
