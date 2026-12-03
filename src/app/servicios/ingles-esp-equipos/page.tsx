import type { Metadata } from "next";
import React from "react";
import { Check, ShieldCheck } from "lucide-react";
import { ESP_EQUIPOS_FAQS } from "@/data/site-content";
import { buildServicePageSchema } from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

const PAGE_URL = "https://idotech.ar/servicios/ingles-esp-equipos";

export const metadata: Metadata = {
  title:
    "Inglés con Fines Específicos (ESP), Propuesta de Valor & Equipos Productivos | IDO Tech",
  description:
    "No son clases particulares de inglés general. Entrenamos a gerentes, supervisores y mandos medios en presentaciones para comunicar la propuesta de valor y transformamos grupos en equipos productivos mediante team building y dinámicas psicosociales.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Inglés ESP & Transformación en Equipos Productivos | IDO Tech",
    description:
      "Entrenamiento corporativo de presentaciones de propuesta de valor en inglés y dinámicas psicosociales para equipos B2B.",
    url: PAGE_URL,
  },
};

const SCHEMA = buildServicePageSchema({
  pageUrl: PAGE_URL,
  breadcrumbs: [
    { name: "Inicio", url: "https://idotech.ar/" },
    { name: "Servicios", url: "https://idotech.ar/servicios" },
    { name: "Inglés ESP & Equipos Productivos", url: PAGE_URL },
  ],
  services: [
    {
      id: "https://idotech.ar/#service-ingles-esp",
      name: "Inglés con Fines Específicos (ESP), Comunicación de Propuesta de Valor y Team Building",
      description:
        "Entrenamiento corporativo para gerentes, supervisores y mandos medios en presentaciones para comunicar la propuesta de valor de su negocio y necesidades a definir, junto con transformación de grupos en equipos productivos mediante team building y dinámicas psicosociales.",
    },
  ],
  faqs: ESP_EQUIPOS_FAQS,
});

const ESP_BULLETS = [
  "Entrenamiento focalizado para gerentes, supervisores y mandos medios (nunca clases particulares de inglés general).",
  "Respaldado por 10 años dictando Inglés de Negocios para gerentes en Fundación Libertad (2010–2020) e inglés técnico en Inst. Sup. N° 4073.",
  "Práctica directa sobre presentaciones ejecutivas para comunicar con claridad la propuesta de valor del negocio.",
  "Adaptación a necesidades comunicacionales a definir: reuniones con clientes del exterior, demos técnicas, negociación y reportes.",
];

const TEAM_BULLETS = [
  "Transformación de grupos de trabajo en equipos productivos mediante team building y dinámicas psicosociales.",
  "Más de 20 programas e intervenciones en clima laboral, salario emocional, prevención del estrés y liderazgo colaborativo, con 83% de reducción de conflictos en equipos.",
  "Alineación de roles, escucha activa y protocolos de respuesta entre áreas comerciales, técnicas y operativas.",
  "Mejora directa en confiabilidad frente al cliente, cohesión interna y sostenibilidad de las ventas.",
];

export default function InglesEspEquiposPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />

      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Servicios", href: "/servicios" },
          { label: "Inglés ESP & Equipos Productivos" },
        ]}
        kicker="Servicio Corporativo · No son clases particulares"
        title="Inglés con Fines Específicos (ESP),"
        accentTitle="Propuesta de Valor & Equipos Productivos"
        subtitle="Entrenamos a gerentes, supervisores y mandos medios para presentar con solidez la propuesta de valor de su negocio y transformamos grupos en equipos productivos."
        actions={[
          {
            label: "Consultar Programa ESP & Equipos",
            href: "/contacto?servicio=ingles-esp-equipos",
            dataService: "ingles-esp-equipos",
          },
          {
            label: "Conocer a Lic. Jorgelina Vernuccio",
            href: "/nosotros",
            variant: "secondary",
          },
        ]}
      />

      <section className="border-b border-ido-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 border-l-2 border-ido-terracota bg-ido-warm-bg/70 p-5 text-sm leading-relaxed text-ido-ink">
            <strong>Aclaración clave de enfoque:</strong> este servicio{" "}
            <strong>no son clases particulares de inglés general</strong> ni
            programas académicos por niveles aislados. Cada entrenamiento se
            diseña sobre objetivos reales de negocio, presentaciones concretas y
            dinámicas de coordinación del equipo.
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col justify-between rounded-xl border border-ido-line bg-ido-cream/55 p-6">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-steel uppercase">
                    <span
                      className="h-1.5 w-1.5 bg-ido-steel"
                      aria-hidden="true"
                    />
                    <span>Pilar 1 · Comunicación Ejecutiva (ESP)</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ido-ink">
                    Presentaciones de Propuesta de Valor &amp; Necesidades a Definir
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ido-slate">
                    Preparamos a quienes lideran reuniones clave para que
                    expliquen el valor diferencial de tu empresa con seguridad,
                    claridad y foco comercial.
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-ido-ink">
                    {ESP_BULLETS.map((b) => (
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

                <div className="mt-5 border-l-2 border-ido-steel bg-ido-mist/60 py-2 pr-3 pl-3.5 text-xs leading-relaxed text-ido-ink">
                  <strong>Impacto en negocio:</strong> eleva la confiabilidad en
                  cuentas internacionales y mejora la defensa de propuestas
                  comerciales.
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-ido-line bg-ido-cream/55 p-6">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-terracota-text uppercase">
                    <span
                      className="h-1.5 w-1.5 bg-ido-terracota"
                      aria-hidden="true"
                    />
                    <span>Pilar 2 · Equipos Productivos</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ido-ink">
                    Team Building &amp; Dinámicas Psicosociales
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ido-slate">
                    Alineamos grupos que hoy trabajan en silos para convertirlos
                    en equipos coordinados, con comunicación interna clara y
                    orientada a resultados.
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm text-ido-ink">
                    {TEAM_BULLETS.map((b) => (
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

                <div className="mt-5 border-l-2 border-ido-steel bg-ido-mist/60 py-2 pr-3 pl-3.5 text-xs leading-relaxed text-ido-ink">
                  <strong>Impacto en negocio:</strong> menos fricciones internas,
                  mayor retención de clientes y mejor rentabilidad operativa.
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="mt-8 rounded-2xl border border-ido-ink/12 bg-ido-cream p-6 sm:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-6">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-terracota-text uppercase">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Dirección del programa
                  </div>
                  <div className="flex items-center gap-3.5">
                    <img
                      src="/images/team/jorgelina-avatar.jpg"
                      alt="Retrato de Lic. Jorgelina Vernuccio"
                      width={64}
                      height={64}
                      loading="lazy"
                      className="h-14 w-14 shrink-0 rounded-xl border border-ido-ink/12 object-cover object-top"
                    />
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-ido-ink">
                      Dirigido por Lic. Jorgelina Vernuccio
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-ido-slate">
                    16 años de trayectoria académica y corporativa
                    (2010–presente). Lic. en Lengua Inglesa (UNL), Profesora
                    Nacional en Inglés (San Bartolomé), Operadora Psicosocial
                    (Inst. N° 1 del Chaco · Fundación Tendrel), Posgrado en
                    Educación (UCA), Liderazgo y Negociación (UTN), Técnicas
                    Cognitivas (Univ. Favaloro), Diplomatura en Terapia Centrada
                    en la Compasión (IPPC) y Marketing Aplicado a la Salud
                    (UADE).{" "}
                    <strong>
                      Responsable de Comunicación y Gestión en Zellart (+20%
                      conversión comercial medible en CRM)
                    </strong>
                    , 10 años como Prof. Titular de Inglés de Negocios para
                    gerentes en Fundación Libertad y Prof. Titular de
                    Sociolingüística e Inglés Técnico (Inst. Sup. N° 4073).
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                  <figure className="space-y-1.5">
                    <div className="aspect-[4/3] overflow-hidden rounded-xl border border-ido-ink/12 bg-[#DDDAD6]">
                      <img
                        src="/images/team/jorgelina-conferencia-auditorio.jpg"
                        alt="Lic. Jorgelina Vernuccio en presentación corporativa en auditorio"
                        width={1050}
                        height={749}
                        loading="lazy"
                        className="h-full w-full object-cover object-[50%_20%]"
                      />
                    </div>
                    <figcaption className="font-mono text-[10.5px] text-ido-slate">
                      Conferencias &amp; comunicación estratégica
                    </figcaption>
                  </figure>

                  <figure className="space-y-1.5">
                    <div className="aspect-[4/3] overflow-hidden rounded-xl border border-ido-ink/12 bg-[#DDDAD6]">
                      <img
                        src="/images/team/jorgelina-ingles-psicosocial.jpg"
                        alt="Lic. Jorgelina Vernuccio dictando seminario en inglés y psicología social"
                        width={773}
                        height={799}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="font-mono text-[10.5px] text-ido-slate">
                      Inglés ESP &amp; Psicología Social aplicada
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqList
        items={ESP_EQUIPOS_FAQS}
        kicker="Preguntas sobre ESP & Equipos"
        heading="Alcance corporativo y metodología"
      />

      <CtaBanner
        title="¿Preparamos un programa a medida para tus mandos o equipo?"
        description="Definimos junto a dirección las presentaciones clave en inglés, objetivos comerciales o dinámicas de team building necesarias."
        primaryLabel="Consultar Inglés ESP & Equipos"
        service="ingles-esp-equipos"
      />
    </>
  );
}
