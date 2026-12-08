import type { Metadata } from "next";
import React from "react";
import { CheckCircle2 } from "lucide-react";
import { buildAboutPageSchema } from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { AboutTeamSection } from "@/components/AboutTeamSection";
import { MissionVisionValuesSection } from "@/components/MissionVisionValuesSection";
import { TestimonialVideoSection } from "@/components/TestimonialVideoSection";
import { EngineeringCasesSection } from "@/components/EngineeringCasesSection";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

const PAGE_URL = "https://www.idotech.com.ar/nosotros";

export const metadata: Metadata = {
  title:
    "Quiénes somos — Ing. Francisco Bondino & Lic. Jorgelina Vernuccio | IDO Tech",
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
  { name: "Inicio", url: "https://www.idotech.com.ar/" },
  { name: "Quiénes somos", url: PAGE_URL },
]);

const WORK_PRINCIPLES = [
  {
    title: "Evidencia antes de presupuestar",
    body: "Auditamos indexación, píxeles, citación en IA y conversaciones reales en menos de una semana antes de proponer desarrollos complejos.",
  },
  {
    title: "Trato directo con socios fundadores",
    body: "No delegamos cuentas B2B en ejecutivos intermedios ni en respuestas genéricas: hablás directo con dirección técnica y lingüística.",
  },
  {
    title: "Criterio honesto y trazable",
    body: "Nunca prometemos posiciones fijas en Google ni en motores de IA; medimos visibilidad, confiabilidad, consultas calificadas y rentabilidad.",
  },
];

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

      <TestimonialVideoSection
        tone="dark"
        id="testimonio-milicic"
        showAutomationLink
      />

      <EngineeringCasesSection
        id="casos-francisco"
        kicker="Casos verificados · Dirección Técnica (Ing. Francisco Bondino)"
        heading="Evidencia real en E-commerce, Web, SEO/GEO y Bots IA"
        surface="cream"
        showSeoLink
      />

      <section className="border-b border-ido-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-ido-steel uppercase">
                <span className="h-1.5 w-1.5 bg-ido-steel" aria-hidden="true" />
                <span>Principios operativos</span>
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ido-ink">
                Cómo cuidamos cada proyecto
              </h2>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-px border border-ido-line bg-ido-line md:grid-cols-3">
            {WORK_PRINCIPLES.map((item) => (
              <div key={item.title} className="h-full bg-white p-6">
                <CheckCircle2
                  className="h-5 w-5 text-ido-steel"
                  aria-hidden="true"
                />
                <h3 className="mt-3 text-lg font-semibold text-ido-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ido-slate">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="¿Conversamos sobre tu plataforma o tu equipo?"
        description="Contactanos directamente sin intermediarios y definamos el primer paso concreto según tu contexto."
        primaryLabel="Ir a Contacto Directo"
        service="diagnostico"
      />
    </>
  );
}
