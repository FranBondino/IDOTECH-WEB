import type { Metadata } from "next";
import React from "react";
import { buildAboutPageSchema } from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { AboutTeamSection } from "@/components/AboutTeamSection";
import { MissionVisionValuesSection } from "@/components/MissionVisionValuesSection";
import { EngineeringCasesSection } from "@/components/EngineeringCasesSection";
import { CtaBanner } from "@/components/CtaBanner";

const PAGE_URL = "https://www.idotech.com.ar/nosotros";

export const metadata: Metadata = {
  title:
    "Quiénes somos en Rosario, Argentina — Ing. Francisco Bondino & Lic. Jorgelina Vernuccio | IDO Tech",
  description:
    "Consultora B2B en Rosario, Santa Fe, Argentina. Conocé a los socios fundadores que unen ingeniería de software, SEO/GEO, IA, lingüística aplicada, Inglés ESP y dinámicas psicosociales.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Quiénes somos | IDO Tech · Rosario, Santa Fe, Argentina",
    description:
      "Trato directo con sus socios fundadores uniendo ingeniería de software y lingüística aplicada en el mismo equipo.",
    url: PAGE_URL,
  },
};

const SCHEMA = buildAboutPageSchema([
  { name: "Inicio", url: "https://www.idotech.com.ar" },
  { name: "Quiénes somos", url: PAGE_URL },
]);

export default function NosotrosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />

      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Quiénes somos" },
        ]}
        kicker="Equipo Directivo · Rosario, Santa Fe, Argentina"
        title="Ingeniería de software y"
        accentTitle="lingüística aplicada en el mismo equipo"
        subtitle="Trabajamos de forma directa con empresas de Rosario, Argentina y Latinoamérica para alinear visibilidad en buscadores e IA, atención comercial en WhatsApp y rentabilidad."
        actions={[
          {
            label: "Diagnóstico en menos de una semana",
            href: "/contacto?servicio=diagnostico",
            dataService: "diagnostico",
          },
          {
            label: "Ver Servicios B2B",
            href: "/servicios",
            variant: "secondary",
          },
        ]}
      />

      <AboutTeamSection showHeader={false} />

      <MissionVisionValuesSection id="identidad" />

      <EngineeringCasesSection
        id="casos-francisco"
        kicker="Casos verificados · Dirección Técnica (Ing. Francisco Bondino)"
        heading="Evidencia real en E-commerce, Web, SEO/GEO y Bots IA"
        surface="cream"
        showSeoLink
      />

      <CtaBanner
        title="¿Conversamos sobre tu plataforma o tu equipo?"
        description="Contactanos directamente sin intermediarios y definamos el primer paso concreto según tu contexto."
        primaryLabel="Ir a Contacto Directo"
        service="diagnostico"
      />
    </>
  );
}
