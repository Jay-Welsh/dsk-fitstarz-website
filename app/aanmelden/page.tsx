import Link from "next/link";
import type { Metadata } from "next";
import { SponsorSpotlight } from "@/components/Sponsors";
import { PageHero } from "@/components/ui";
import SignupForm from "@/components/SignupForm";
import { helpOptions } from "@/lib/club";

export const metadata: Metadata = { title: "Aanmelden" };

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Word lid"
        title="Aan"
        gold="melden"
        lead="Plezier staat voorop. Vul het formulier in, dan nemen we zo snel mogelijk contact met je op. Let op: dit is nog geen inschrijving."
      />
      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: "start" }}>
          <div className="card gold-edge">
            <SignupForm helpOptions={helpOptions} />
          </div>
          <div>
            <h3>Iedereen helpt mee</h3>
            <p className="muted">
              DSK draait op vrijwilligers: ouders, leiders, trainers en jeugdleden. In het formulier geef je aan hoe jij de club kunt helpen.
            </p>
            <h3 style={{ marginTop: 32 }}>Wat kost het?</h3>
            <p className="muted">De contributie hangt af van je geboortejaar. <Link href="/contributie">Bekijk de bedragen</Link>.</p>
          </div>
        </div>
      </section>
      <div className="container spotlight-wrap"><SponsorSpotlight seed="aanmelden" /></div>
    </>
  );
}
