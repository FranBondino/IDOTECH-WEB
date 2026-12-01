import type { Metadata } from "next";
import React from "react";
import { buildContactPageSchema } from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { ContactPageClient } from "@/components/ContactPageClient";

const PAGE_URL = "https://idotech.ar/contacto";

export const metadata: Metadata = {
  title:
    "Contacto Directo — Diagnóstico, SEO/GEO, Automatización & Formación | IDO Tech",
  description:
    "Hablá directamente con Ing. Francisco Bondino y Lic. Jorgelina Vernuccio desde Rosario, Santa Fe, Argentina. Prepará tu consulta para WhatsApp o correo electrónico.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Contacto Directo | IDO Tech · Rosario, Santa Fe, Argentina",
    description:
      "Atención B2B directa con los socios fundadores sin ejecutivos intermedios.",
    url: PAGE_URL,
  },
};

const SCHEMA = buildContactPageSchema([
  { name: "Inicio", url: "https://idotech.ar/" },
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
        kicker="06 / Contacto Directo · Sin intermediarios"
        title="Empecemos por la"
        accentTitle="evidencia real de tu ecosistema"
        subtitle="Elegí la línea prioritaria y prepará tu consulta lista para enviar por WhatsApp directo con Ing. Francisco Bondino, Lic. Jorgelina Vernuccio o por correo."
      />

      <ContactPageClient />
    </>
  );
}
