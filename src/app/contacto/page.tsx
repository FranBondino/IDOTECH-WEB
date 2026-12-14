import type { Metadata } from "next";
import React from "react";
import { buildContactPageSchema } from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { ContactPageClient } from "@/components/ContactPageClient";

const PAGE_URL = "https://www.idotech.com.ar/contacto";

export const metadata: Metadata = {
  title:
    "Contacto Directo en Rosario y Argentina — SEO, GEO, WhatsApp Automatizado & Formación | IDO Tech",
  description:
    "Hablá directamente con IDO Tech desde Rosario, Santa Fe, Argentina. Escribinos a hola@idotech.com.ar, por WhatsApp o prepará tu consulta para diagnóstico.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Contacto Directo | IDO Tech · Rosario, Santa Fe, Argentina",
    description:
      "Atención B2B directa con los socios fundadores sin ejecutivos intermedios.",
    url: PAGE_URL,
  },
};

const SCHEMA = buildContactPageSchema([
  { name: "Inicio", url: "https://www.idotech.com.ar" },
  { name: "Contacto", url: PAGE_URL },
]);

export default function ContactoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />

      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Contacto" },
        ]}
        kicker="Contacto Directo · Sin intermediarios"
        title="Empecemos por la"
        accentTitle="evidencia real de tu ecosistema"
        subtitle="Elegí la línea prioritaria y prepará tu consulta lista para enviar por WhatsApp o a hola@idotech.com.ar."
      />

      <ContactPageClient />
    </>
  );
}
