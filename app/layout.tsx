import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SponsorBar } from "@/components/Sponsors";
import { club } from "@/lib/club";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: `${club.name} · ${club.subtitle}`, template: `%s · ${club.name}` },
  description: `DSK, voetbalclub Haarlem-Oost: ${club.tagline}. Ruim een eeuw clubvoetbal, met nieuwe dynamiek door Fitstarz.`,
  openGraph: { images: ["/img/logo-dsk-fitstarz.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" suppressHydrationWarning>
      <head>
        {/* Thema vóór het tekenen zetten, zodat lichte modus niet eerst donker flitst */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("dsk-theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}` }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;1,700;1,800&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <a className="skip" href="#main">Naar inhoud</a>
        <Header />
        <main id="main">{children}</main>
        <SponsorBar />
        <Footer />
      </body>
    </html>
  );
}
