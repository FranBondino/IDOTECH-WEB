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

const PAGE_URL = "https://www.idotech.com.ar/formacion-it-ia";

export const metadata: Metadata = {
  title:
    "Capacitación y Mentoría IT & IA para Empresas y PMs en Argentina | IDO Tech",
  description:
    "Capacitaciones B2B in-company y mentorías 1-a-1 desde Rosario, Argentina para todo LATAM, dirigidas por Ing. Francisco Bondino. Criterios prácticos de arquitectura, adopción de IA, costos y calidad para equipos de producto y negocio.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "Capacitación y Mentoría IT & IA para Empresas y PMs en Argentina | IDO Tech",
    description:
      "Programas prácticos para Product Managers, operaciones y mandos medios que toman decisiones sobre tecnología e IA en Argentina y Latinoamérica.",
    url: PAGE_URL,
  },
};

const SCHEMA = buildCoursePageSchema({
  pageUrl: PAGE_URL,
  breadcrumbs: [
    { name: "Inicio", url: "https://www.idotech.com.ar" },
    { name: "Formación IT & IA", url: PAGE_URL },
  ],
  courseName: "IDO Tech · Formación IT & IA para PMs y Perfiles No Técnicos",
  courseDescription:
    "Capacitaciones B2B in-company y mentorías 1-a-1 prácticas sobre arquitectura IT, adopción de IA, costos y calidad aplicadas a procesos reales.",
  faqs: FORMACION_FAQS,
});

const MODALITIES = [
  {
    icon: <Building2 className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    tag: "Modalidad A · B2B In-Company",
    title: "Equipos de Producto, Operaciones y Mandos Medios",
    bullets: [
      "Talleres prácticos adaptados a las herramientas, presupuestos y casos reales de la empresa.",
      "Criterios accionables de arquitectura, seguridad, costos operativos y evaluación de soluciones con IA.",
      "Articulable con comunicación ejecutiva e inglés corporativo junto a Lic. Jorgelina Vernuccio.",
    ],
  },
  {
    icon: <UserCheck className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    tag: "Modalidad B · 1-a-1",
    title: "Mentorías para PMs y Perfiles No Técnicos en Transición",
    bullets: [
      "Acompañamiento directo sobre casos concretos para liderar equipos técnicos y proyectos con IA.",
      "Práctica real para evaluar proveedores, priorizar integraciones y evitar costos ocultos.",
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
        subtitle="Capacitación práctica B2B in-company y mentorías 1-a-1 con casos reales para tomar decisiones rentables, confiables y medibles."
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
          <Reveal>
            <div className="mb-10 grid items-center gap-8 rounded-2xl border border-ido-ink/12 bg-white p-6 sm:p-8 lg:grid-cols-12">
              <div className="overflow-hidden rounded-xl border border-ido-ink/10 bg-[#DDDAD6] lg:col-span-5">
                <div className="aspect-[16/11] w-full overflow-hidden">
                  <img
                    src="/images/team/francisco-sistemas-ia.jpg"
                    alt="Ing. Francisco Bondino dirigiendo IDO Tech Formación IT e IA"
                    width={1176}
                    height={1000}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="space-y-3 lg:col-span-7">
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                  Dirección Académica y Técnica
                </div>
                <h2 className="text-2xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-3xl">
                  Dictado directamente por Ing. Francisco Bondino
                </h2>
                <p className="text-sm leading-relaxed text-ido-slate sm:text-base">
                  Ingeniero en Sistemas Informáticos (UAI, Rosario) con
                  experiencia en producción en arquitecturas WhatsApp 24/7 +
                  CRM, automatización e IA aplicada. Cada sesión trabaja sobre
                  casos reales de arquitectura, costos y evaluación de
                  soluciones, articulable con comunicación ejecutiva e inglés
                  corporativo junto a Lic. Jorgelina Vernuccio.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            {MODALITIES.map((mod, idx) => (
              <Reveal key={mod.tag} delay={0.06 * idx}>
                <div className="h-full rounded-xl border border-ido-line bg-white p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-steel uppercase">
                      <span
                        className="h-1.5 w-1.5 bg-ido-steel"
                        aria-hidden="true"
                      />
                      <span>{mod.tag}</span>
                    </div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ido-line bg-ido-cream">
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
        heading="Modalidades, perfil de participantes y enfoque"
      />

      <CtaBanner
        title="¿Querés implementar un taller in-company o mentoría 1-a-1?"
        description="Contanos el perfil de tu equipo o tus objetivos como PM y armamos el programa con los casos reales más relevantes para tu operación."
        primaryLabel="Consultar Formación IT & IA"
        service="formacion"
      />
    </>
  );
}
