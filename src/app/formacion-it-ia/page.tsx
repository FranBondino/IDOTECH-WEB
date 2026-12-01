import type { Metadata } from "next";
import React from "react";
import { Building2, Check, UserCheck } from "lucide-react";
import { FORMACION_FAQS } from "@/data/site-content";
import { buildCoursePageSchema } from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { FormacionLabSection } from "@/components/FormacionLabSection";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

const PAGE_URL = "https://idotech.ar/formacion-it-ia";

export const metadata: Metadata = {
  title:
    "Formación IT & IA para Equipos B2B y PMs No Técnicos | IDO Tech",
  description:
    "Capacitaciones B2B in-company y mentorías 1-a-1 o cohortes dirigidas por Ing. Francisco Bondino. Simuladores en vivo de Model Routing, Batch API/TCO, Build vs. Buy y AI Evals.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "IDO Tech · Formación IT & IA con Simuladores Interactivos en Vivo",
    description:
      "Programas prácticos para Product Managers, operaciones y mandos medios que deciden arquitectura, costos e IA.",
    url: PAGE_URL,
  },
};

const SCHEMA = buildCoursePageSchema({
  pageUrl: PAGE_URL,
  breadcrumbs: [
    { name: "Inicio", url: "https://idotech.ar/" },
    { name: "Formación IT & IA", url: PAGE_URL },
  ],
  courseName: "IDO Tech · Formación IT & IA para PMs y Perfiles No Técnicos",
  courseDescription:
    "Capacitaciones B2B in-company y mentorías 1-a-1 o cohortes con simuladores interactivos propios en vivo sobre Model Routing, Batch API/TCO, Build vs. Buy, Rollout Canary y AI Evals.",
  faqs: FORMACION_FAQS,
});

const MODALITIES = [
  {
    icon: <Building2 className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    tag: "Modalidad A · B2B In-Company",
    title: "Equipos de Producto, Operaciones y Mandos Medios",
    bullets: [
      "Talleres prácticos adaptados al stack, presupuestos y casos reales de la empresa.",
      "Criterios accionables de arquitectura, seguridad, costos por consulta y evaluación RAG/LLM.",
      "Articulable con comunicación ejecutiva e inglés técnico/de negocios (ESP) junto a Lic. Jorgelina Vernuccio.",
    ],
  },
  {
    icon: <UserCheck className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    tag: "Modalidad B · 1-a-1 y Cohortes",
    title: "Mentorías para PMs y Perfiles No Técnicos en Transición",
    bullets: [
      "Acompañamiento directo con simuladores en vivo para liderar equipos técnicos y proyectos con IA.",
      "Práctica sobre Build vs. Buy, Model Gateway, Rollout Shadow/Canary y observabilidad.",
      "Sin relleno académico: decisiones reales aplicables desde el primer día.",
    ],
  },
];

export default function FormacionItIaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />

      <PageHero
        tone="dark"
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Formación IT & IA" },
        ]}
        kicker="Vertical Dedicada · Dirigida por Ing. Francisco Bondino"
        title="IDO Tech · Formación IT & IA"
        accentTitle="para equipos y PMs no técnicos"
        subtitle="Capacitación práctica B2B in-company y mentorías 1-a-1 con simuladores interactivos propios en vivo para tomar decisiones rentables, confiables y medibles."
        actions={[
          {
            label: "Consultar Programa o Mentoría",
            href: "/contacto?servicio=formacion",
            dataService: "formacion",
          },
          {
            label: "Ver Servicios Consultivos",
            href: "/servicios",
            variant: "secondary",
          },
        ]}
      />

      <FormacionLabSection showHeader={false} />

      <section className="border-b border-ido-line bg-ido-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {MODALITIES.map((mod, idx) => (
              <Reveal key={mod.tag} delay={0.06 * idx}>
                <div className="h-full rounded-[3px] border border-ido-line bg-white p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-steel uppercase">
                      <span
                        className="h-1.5 w-1.5 bg-ido-steel"
                        aria-hidden="true"
                      />
                      <span>{mod.tag}</span>
                    </div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-ido-line bg-ido-cream">
                      {mod.icon}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold tracking-[-0.015em] text-ido-ink">
                    {mod.title}
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-ido-slate">
                    {mod.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-ido-steel"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqList
        items={FORMACION_FAQS}
        kicker="Preguntas sobre Formación IT & IA"
        heading="Modalidades, perfil de participantes y simuladores"
      />

      <CtaBanner
        title="¿Querés implementar un taller in-company o mentoría 1-a-1?"
        description="Contanos el perfil de tu equipo o tus objetivos como PM y armamos el temario con los simuladores en vivo adecuados."
        primaryLabel="Consultar Formación IT & IA"
        service="formacion"
      />
    </>
  );
}
