import type { Metadata } from "next";
import React from "react";
import { AudioLines, BotMessageSquare, CalendarCheck2, Check, Languages } from "lucide-react";
import { AUTOMATION_FAQS } from "@/data/site-content";
import { buildServicePageSchema } from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { WhatsappCalibrationLab } from "@/components/WhatsappCalibrationLab";
import { TestimonialVideoSection } from "@/components/TestimonialVideoSection";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

const PAGE_URL = "https://idotech.ar/servicios/automatizacion-whatsapp-ia";

export const metadata: Metadata = {
  title:
    "Automatizaciones Calibradas 24/7 — WhatsApp Cloud API, Whisper, IA & CRM | IDO Tech",
  description:
    "Asistentes 24/7 con WhatsApp Cloud API, OpenAI, Whisper (audios), CRM y Google Calendar regulados lingüísticamente por Lic. Jorgelina Vernuccio para convertir más consultas en ventas.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Automatizaciones WhatsApp + IA con Calibración Lingüística | IDO Tech",
    description:
      "Ingeniería robusta + regulación sociolingüística y psicopedagógica para no perder leads ni sonar robótico.",
    url: PAGE_URL,
  },
};

const SCHEMA = buildServicePageSchema({
  pageUrl: PAGE_URL,
  breadcrumbs: [
    { name: "Inicio", url: "https://idotech.ar/" },
    { name: "Servicios", url: "https://idotech.ar/servicios" },
    { name: "Automatizaciones WhatsApp & IA", url: PAGE_URL },
  ],
  services: [
    {
      id: "https://idotech.ar/#service-automatizacion",
      name: "Automatizaciones Calibradas con WhatsApp Cloud API e IA",
      description:
        "Asistentes 24/7 integrados con WhatsApp Cloud API, OpenAI, Whisper para audios, CRM y Google Calendar con regulación sociolingüística continua.",
    },
  ],
  faqs: AUTOMATION_FAQS,
  includeVideoTestimonial: true,
});

const STACK_PILLARS = [
  {
    icon: <AudioLines className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    title: "Audios reales con Whisper",
    body: "El 40%+ de los mensajes en LATAM llegan como nota de voz. El asistente los transcribe y responde con precisión contextual sin mandar a completar formularios.",
  },
  {
    icon: <Languages className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    title: "Calibración sociolingüística",
    body: "Lic. Jorgelina Vernuccio regula prompts, tono, registro ES/EN, manejo de objeciones y derivación humana para sostener la confiabilidad de tu marca.",
  },
  {
    icon: <CalendarCheck2 className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    title: "Conexión directa a CRM & Calendar",
    body: "Cada conversación calificada registra datos limpios en tu CRM y propone horarios disponibles en Google Calendar para transformar consultas en ventas.",
  },
];

const VERIFIED_BACKING = [
  "Experiencia directa en diseño e integración del sistema WhatsApp 24/7 + CRM en IGA Red Internacional para escuelas de Latinoamérica (Ing. Francisco Bondino).",
  "Regulación comunicacional y protocolos en CRM con +20% de conversión comercial medible en Zellart (Lic. Jorgelina Vernuccio).",
  "Auditoría continua sobre conversaciones reales para ajustar objeciones y proteger la tasa de cierre.",
];

export default function AutomatizacionWhatsappPage() {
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
          { label: "Automatizaciones WhatsApp & IA" },
        ]}
        kicker="Escalón 03 · Más clientes, ventas y rentabilidad 24/7"
        title="Automatizaciones Calibradas con"
        accentTitle="WhatsApp Cloud API, Whisper & CRM"
        subtitle="Combinamos ingeniería backend confiable con calibración sociolingüística para transformar consultas y audios fuera de horario en reuniones agendadas."
        actions={[
          {
            label: "Evaluar Bot Calibrado",
            href: "/contacto?servicio=automatizacion",
            dataService: "automatizacion",
          },
          {
            label: "Ver cómo integramos APIs",
            href: "/servicios/desarrollo-software",
            variant: "secondary",
          },
        ]}
      />

      <section className="border-b border-ido-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-px border border-ido-line bg-ido-line md:grid-cols-3">
            {STACK_PILLARS.map((pillar) => (
              <div key={pillar.title} className="h-full bg-white p-6">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-ido-line bg-ido-cream">
                  {pillar.icon}
                </div>
                <h2 className="mt-4 text-lg font-semibold text-ido-ink">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ido-slate">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-ido-ink bg-dot-grid-dark py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="space-y-5 lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-ido-terracota-claro uppercase">
              <span
                className="h-1.5 w-1.5 bg-ido-terracota"
                aria-hidden="true"
              />
              <span>Ingeniería + Psicopedagogía conversacional</span>
            </div>
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-white">
              Por qué un bot sin calibración te hace perder ventas
            </h2>
            <p className="text-sm leading-relaxed text-ido-bruma/90 sm:text-base">
              Responder rápido no alcanza si el mensaje suena impersonal, ignora
              el contexto de un audio o responde con rigidez ante una objeción.
            </p>
            <ul className="space-y-3 text-sm text-ido-cream/90">
              {VERIFIED_BACKING.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-ido-terracota-claro"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <WhatsappCalibrationLab />
          </Reveal>
        </div>
      </section>

      <TestimonialVideoSection tone="light" id="testimonio-chatbot" />

      <FaqList
        items={AUTOMATION_FAQS}
        kicker="Preguntas sobre Automatizaciones"
        heading="Implementación, audios y derivación a tu equipo"
      />

      <CtaBanner
        title="¿Querés evaluar un asistente WhatsApp + CRM para tu negocio?"
        description="Revisamos tu flujo actual de consultas, objeciones frecuentes y agenda para diseñar una automatización calibrada."
        primaryLabel="Consultar Automatización 24/7"
        service="automatizacion"
      />
    </>
  );
}
