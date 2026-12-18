import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
export const metadata: Metadata = { title: "Privacy & cookies" };
export default function Page() {
  return (
    <>
      <PageHero eyebrow="Vereniging" title="Privacy & " gold="cookies" />
      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          <p>Deze site plaatst alleen functionele cookies en gebruikt geen analyse- of marketingcookies.</p>
          <p className="muted">[Volledige privacyverklaring van de vereniging invoegen.]</p>
        </div>
      </section>
    </>
  );
}
