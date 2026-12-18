import type { Metadata } from "next";
import LiveDataPage from "@/components/LiveDataPage";
import { liveData } from "@/lib/club";
export const metadata: Metadata = { title: "Uitslagen" };
export default function Page() {
  return <LiveDataPage eyebrow="Wedstrijden" title="Uit" gold="slagen" lead="De laatste uitslagen van alle DSK-teams." source={liveData.uitslagen} />;
}
