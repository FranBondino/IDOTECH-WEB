import type { Metadata } from "next";
import {
  IBM_Plex_Sans,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { SiteChrome } from "@/components/SiteChrome";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const plusJakartaBrand = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "800"],
  variable: "--font-brand",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://idotech.ar"),
  title: "IDO Tech · SEO, GEO, Automatización Calibrada & Formación IT/IA",
  description:
    "Consultora B2B en Rosario, Santa Fe, Argentina. Diagnóstico digital en 3–5 días, SEO y GEO sin migraciones, automatizaciones WhatsApp/IA, desarrollo web y software a medida, Formación IT & IA e Inglés con Fines Específicos (ESP) y Team Building.",
  alternates: {
    canonical: "https://idotech.ar/",
  },
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "IDO Tech · Sistemas que posicionan. Lenguaje que convierte.",
    description:
      "SEO, GEO, automatizaciones calibradas en WhatsApp/CRM, software a medida, Formación IT & IA e Inglés ESP desde Rosario para Argentina y LATAM.",
    url: "https://idotech.ar/",
    siteName: "IDO Tech",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IDO Tech · SEO, GEO & Automatización con Calibración Lingüística",
    description:
      "Consultora B2B en Rosario, Santa Fe, Argentina. Ingeniería de software y lingüística aplicada para visibilidad, confiabilidad, ventas y rentabilidad.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-AR"
      className={`${ibmPlexSans.variable} ${jetbrainsMono.variable} ${plusJakartaBrand.variable}`}
    >
      <body className="min-h-screen bg-ido-cream text-ido-ink antialiased selection:bg-ido-steel selection:text-white">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
