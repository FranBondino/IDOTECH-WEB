import type { Metadata } from "next";
import {
  Inter,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { SiteChrome } from "@/components/SiteChrome";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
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
  metadataBase: new URL("https://www.idotech.com.ar"),
  title:
    "IDO Tech · Agencia SEO y GEO en Rosario | Posicionamiento Google, IA y WhatsApp Automatizado",
  description:
    "Consultora B2B en Rosario, Santa Fe, Argentina. Posicionamiento SEO en Google y ChatGPT/Gemini (GEO), automatización de WhatsApp con IA y audios, desarrollo web SEO y software a medida, Formación IT & IA e Inglés Corporativo.",
  alternates: {
    canonical: "https://www.idotech.com.ar",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/icon-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "IDO Tech · Sistemas que posicionan. Lenguaje que convierte.",
    description:
      "Posicionamiento SEO en Google e IA (GEO), WhatsApp automatizado que entiende audios, desarrollo web y software a medida, Inglés ESP y capacitación IT/IA desde Rosario para Argentina y Latinoamérica.",
    url: "https://www.idotech.com.ar",
    siteName: "IDO Tech",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "IDO Tech · Posicionamiento SEO en Google e IA (GEO) & Automatización WhatsApp",
    description:
      "Consultora B2B en Rosario, Santa Fe, Argentina. Más visibilidad, confiabilidad, clientes, ventas y rentabilidad.",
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
        <GoogleAnalytics />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
