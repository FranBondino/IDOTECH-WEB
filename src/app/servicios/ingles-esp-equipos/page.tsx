import type { Metadata } from "next";
import React from "react";
import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { InstagramMark } from "@/components/InstagramMark";
import { ESP_EQUIPOS_FAQS } from "@/data/site-content";
import { buildServicePageSchema } from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

const PAGE_URL = "https://www.idotech.com.ar/servicios/ingles-esp-equipos";

export const metadata: Metadata = {
  title:
    "Inglés Corporativo (ESP), Liderazgo y Team Building en Rosario y Argentina | IDO Tech",
  description:
    "En Rosario, Argentina y LATAM: mentorías y capacitaciones en Comunicación con Impacto y Liderazgo Colaborativo, Team Building / Focus Group, dinámicas psicosociales e Inglés con Fines Específicos (no son clases particulares de inglés general).",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "Inglés Corporativo (ESP), Liderazgo y Equipos Productivos en Rosario | IDO Tech",
    description:
      "Comunicación estratégica, liderazgo colaborativo, dinámicas psicosociales e Inglés con Fines Específicos para empresas y mandos B2B en Argentina.",
    url: PAGE_URL,
  },
};

const SCHEMA = buildServicePageSchema({
  pageUrl: PAGE_URL,
  breadcrumbs: [
    { name: "Inicio", url: "https://www.idotech.com.ar" },
    { name: "Servicios", url: "https://www.idotech.com.ar/servicios" },
    { name: "Inglés ESP & Equipos Productivos", url: PAGE_URL },
  ],
  services: [
    {
      id: "https://www.idotech.com.ar/#service-ingles-esp",
      name: "Inglés con Fines Específicos (ESP), Comunicación de Propuesta de Valor y Team Building",
      description:
        "Entrenamiento corporativo para gerentes, supervisores y mandos medios en presentaciones para comunicar la propuesta de valor de su negocio y necesidades a definir, junto con transformación de grupos en equipos productivos mediante team building y dinámicas psicosociales.",
    },
  ],
  faqs: ESP_EQUIPOS_FAQS,
});

const ESP_BULLETS = [
  "Entrenamiento focalizado para gerentes, supervisores y mandos medios (nunca clases particulares de inglés general).",
  "Respaldado por 10 años dictando Inglés de Negocios para gerentes en Fundación Libertad e inglés técnico en Inst. Sup. N° 4073.",
  "Práctica directa sobre presentaciones ejecutivas para comunicar con claridad la propuesta de valor del negocio.",
  "Adaptación a necesidades comunicacionales a definir: reuniones con clientes del exterior, demos técnicas, negociación y reportes.",
];

const TEAM_BULLETS = [
  "Mentorías y capacitaciones en Comunicación con Impacto, Liderazgo Colaborativo y defensa de la propuesta de valor.",
  "Transformación de grupos de trabajo en equipos productivos mediante team building, focus group y dinámicas psicosociales.",
  "Más de 20 programas e intervenciones en clima laboral, salario emocional, prevención del estrés y liderazgo colaborativo, con 83% de reducción de conflictos en equipos.",
  "Alineación de roles, escucha activa y protocolos de comunicación entre áreas comerciales, técnicas y operativas.",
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
          { label: "Equipos & Inglés ESP" },
        ]}
        kicker="Comunicación Estratégica, Liderazgo & Inglés Corporativo"
        title="Comunicación con Impacto,"
        accentTitle="Liderazgo Colaborativo & Inglés ESP"
        subtitle="Mentorías y capacitaciones para gerentes, supervisores y mandos medios: transformamos grupos en equipos productivos mediante team building, focus group y dinámicas psicosociales, y entrenamos presentaciones ejecutivas en Inglés con Fines Específicos."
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
                    <span>Servicio 06 · Inglés con Fines Específicos (ESP)</span>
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
              <div
                id="equipos"
                className="flex h-full flex-col justify-between rounded-xl border border-ido-line bg-ido-cream/55 p-6"
              >
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-terracota-text uppercase">
                    <span
                      className="h-1.5 w-1.5 bg-ido-terracota"
                      aria-hidden="true"
                    />
                    <span>Servicio 05 · Comunicación, Liderazgo &amp; Equipos</span>
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ido-ink">
                    Comunicación Estratégica, Liderazgo Colaborativo &amp; Equipos Productivos
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ido-slate">
                    Mentorías y capacitaciones en Comunicación con Impacto,
                    Liderazgo Colaborativo, focus group y dinámicas
                    psicosociales para convertir grupos en equipos alineados.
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
                    Nacional en Inglés (San Bartolomé), Operadora Psicosocial,
                    Posgrado en Educación (UCA), Liderazgo y Negociación (UTN),
                    Técnicas Cognitivas (Univ. Favaloro), Diplomatura en Terapia
                    Centrada en la Compasión (IPPC) y Marketing Aplicado a la
                    Salud (UADE).{" "}
                    <strong>
                      Responsable de Comunicación y Gestión en Zellart (+20%
                      conversión comercial medible en CRM)
                    </strong>
                    . Trabajó 10 años como profesora titular de Inglés de
                    Negocios para gerentes en Fundación Libertad, es asesora
                    pedagógica en la Tecnicatura Superior en Psicología Social
                    dictada en Fundación Tendrel y Prof. Titular de
                    Sociolingüística e Inglés Técnico (Inst. Sup. N° 4073).
                  </p>
                  <div className="pt-1">
                    <a
                      href="https://www.instagram.com/jorgelina.vernuccio/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-ido-ink/15 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-ido-ink transition-colors hover:border-ido-terracota-text hover:text-ido-terracota-text"
                    >
                      <InstagramMark className="h-3.5 w-3.5 text-ido-terracota-text" />
                      <span>@jorgelina.vernuccio</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3 lg:col-span-6">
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
                      Inglés ESP &amp; Psicología Social
                    </figcaption>
                  </figure>

                  <figure className="space-y-1.5">
                    <div className="aspect-[4/3] overflow-hidden rounded-xl border border-ido-ink/12 bg-[#DDDAD6]">
                      <img
                        src="/images/team/jorgelina-taller-equipos.jpg"
                        alt="Lic. Jorgelina Vernuccio dictando capacitación corporativa y dinámicas de equipo"
                        width={1000}
                        height={750}
                        loading="lazy"
                        className="h-full w-full object-cover object-[50%_22%]"
                      />
                    </div>
                    <figcaption className="font-mono text-[10.5px] text-ido-slate">
                      Talleres, focus group &amp; liderazgo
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
