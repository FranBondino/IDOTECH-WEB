import type { Metadata } from "next";
import {
  Inter,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { SiteChrome } from "@/components/SiteChrome";
import "./globals.css";

const plusJakartaDisplay = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const interBody = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://idotech.ar"),
  title:
    "IDO Tech · Ingeniería de Oportunidades | SEO, GEO, WhatsApp IA & Formación",
  description:
    "IDO Tech (Ingeniería de Oportunidades) — Consultora B2B en Rosario, Santa Fe, Argentina. Diagnóstico digital en 3–5 días, SEO y GEO sin migraciones, automatizaciones WhatsApp/IA, desarrollo web y software a medida, Formación IT & IA e Inglés ESP.",
  alternates: {
    canonical: "https://idotech.ar/",
  },
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "IDO Tech · Sistemas que posicionan. Lenguaje que convierte.",
    description:
      "Ingeniería de Oportunidades: SEO, GEO, automatizaciones calibradas en WhatsApp/CRM, software a medida, Formación IT & IA e Inglés ESP desde Rosario para Argentina y LATAM.",
    url: "https://idotech.ar/",
    siteName: "IDO Tech",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "IDO Tech · Ingeniería de Oportunidades | SEO, GEO & Automatización Calibrada",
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
      className={`${plusJakartaDisplay.variable} ${interBody.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-ido-cream text-ido-ink antialiased selection:bg-ido-steel selection:text-white">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
