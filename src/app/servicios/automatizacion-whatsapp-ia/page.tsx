import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight, AudioLines, BotMessageSquare, CalendarCheck2, Check, Languages } from "lucide-react";
import { AUTOMATION_FAQS } from "@/data/site-content";
import { buildServicePageSchema } from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { ClinicWhatsappSimulator } from "@/components/ClinicWhatsappSimulator";
import { WhatsappCalibrationLab } from "@/components/WhatsappCalibrationLab";
import { EngineeringCasesSection } from "@/components/EngineeringCasesSection";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

const PAGE_URL = "https://www.idotech.com.ar/servicios/automatizacion-whatsapp-ia";

export const metadata: Metadata = {
  title:
    "Automatización de WhatsApp con IA en Rosario y Argentina — Cloud API, Whisper & CRM | IDO Tech",
  description:
    "Asistentes 24/7 en Rosario, Santa Fe y toda Argentina con WhatsApp Cloud API, OpenAI, transcripción de audios Whisper, CRM y Google Calendar regulados lingüísticamente por Lic. Jorgelina Vernuccio.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "Automatización de WhatsApp con IA en Rosario y Argentina | IDO Tech",
    description:
      "Ingeniería robusta + regulación sociolingüística y psicopedagógica para no perder leads ni sonar robótico en empresas de Rosario y Argentina.",
    url: PAGE_URL,
  },
};

const SCHEMA = buildServicePageSchema({
  pageUrl: PAGE_URL,
  breadcrumbs: [
    { name: "Inicio", url: "https://www.idotech.com.ar" },
    { name: "Servicios", url: "https://www.idotech.com.ar/servicios" },
    { name: "Automatizaciones WhatsApp & IA", url: PAGE_URL },
  ],
  services: [
    {
      id: "https://www.idotech.com.ar/#service-automatizacion",
      name: "Automatizaciones Calibradas con WhatsApp Cloud API e IA",
      description:
        "Asistentes 24/7 integrados con WhatsApp Cloud API, OpenAI, Whisper para audios, CRM y Google Calendar con regulación sociolingüística continua.",
    },
  ],
  faqs: AUTOMATION_FAQS,
});

const STACK_PILLARS = [
  {
    icon: <AudioLines className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    title: "Coequiper comercial 24/7 y audios con Whisper",
    body: "Atiende consultas y notas de voz en simultáneo sin multiplicar costos fijos, responde objeciones iniciales y libera a tus vendedores para negociar y cerrar.",
  },
  {
    icon: <Languages className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    title: "Calibración conversacional y traducción semántica",
    body: "Lic. Jorgelina Vernuccio diseña tono, traducción de tecnicismos internos a lenguaje claro y disparadores de derivación humana con contexto completo, evitando la frialdad artificial.",
  },
  {
    icon: <CalendarCheck2 className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    title: "Integración CRM/Calendar y QA Conversacional",
    body: "Registra leads limpios en tu CRM y Google Calendar y realiza Auditoría de Calidad Comunicativa continua sobre chats reales para evitar fugas de oportunidades.",
  },
];

const BOT_FAIL_CAUSES = [
  {
    label: "Tono robótico y distante",
    detail: "Respuestas mecánicas que generan rechazo emocional en el primer minuto de contacto.",
  },
  {
    label: "Exceso de tecnicismos internos",
    detail: "Vocabulario corporativo o técnico que sube la fricción cognitiva y frena la compra.",
  },
  {
    label: "Callejones sin salida",
    detail: "Bucles repetitivos sin derivación humana a tiempo ni contexto completo para el vendedor.",
  },
];

const VERIFIED_BACKING = [
  "Trayectoria previa en IGA Red Internacional (WhatsApp + Instagram): durante su etapa en la empresa, Ing. Francisco Bondino optimizó el agente comercial Sofía logrando pasar de 9 a un promedio de ~33 matrículas cerradas en sede Rosario con flujo completo —averiguación de cupo, cobro, matriculación y envío de contrato para firma digital— en múltiples filiales.",
  "Responsable de Comunicación y Gestión en Zellart, con +20% de conversión comercial medible en CRM y chatbot calibrado (Lic. Jorgelina Vernuccio).",
  "Auditoría de Calidad Comunicativa (QA Conversacional) continua sobre chats reales para detectar frenos y mejorar la tasa de cierre.",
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
        subtitle="Un coequiper comercial que no reemplaza a tu equipo de ventas: absorbe el volumen 24/7 y notas de voz con Whisper, califica oportunidades y deriva con contexto completo para que tus vendedores se enfoquen en negociar y cerrar."
        actions={[
          {
            label: "Evaluar Bot Calibrado",
            href: "/contacto?servicio=automatizacion",
            dataService: "automatizacion",
          },
          {
            label: "Probar Simulador en Vivo",
            href: "#simulador-vivo",
            variant: "secondary",
          },
        ]}
      />

      <section className="border-b border-ido-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-px border border-ido-line bg-ido-line md:grid-cols-3">
            {STACK_PILLARS.map((pillar) => (
              <div key={pillar.title} className="h-full bg-white p-6">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ido-line bg-ido-cream">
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

      <ClinicWhatsappSimulator
        id="simulador-vivo"
        surface="cream"
        showStandaloneLink
      />

      <section className="border-b border-white/10 bg-ido-ink py-16 text-white sm:py-20">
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
              Responder rápido no alcanza si el canal pierde oportunidades por
              implementación puramente técnica, sin mirada humana:
            </p>
            <div className="space-y-2.5 rounded-xl border border-white/12 bg-white/[0.04] p-4">
              {BOT_FAIL_CAUSES.map((cause) => (
                <div key={cause.label} className="text-xs leading-relaxed sm:text-[13px]">
                  <span className="font-semibold text-ido-terracota-claro">
                    {cause.label}:{" "}
                  </span>
                  <span className="text-ido-cream/90">{cause.detail}</span>
                </div>
              ))}
            </div>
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

      <EngineeringCasesSection
        id="caso-iga-sofia"
        caseIds={["iga-sofia"]}
        kicker="Trayectoria previa · Experiencia aplicada hoy en IDO Tech"
        heading="Sofía en IGA: de WhatsApp e Instagram hasta la firma digital"
        subtitle="Trabajo realizado por Ing. Francisco Bondino durante su etapa en IGA Red Internacional: optimizó el agente comercial Sofía pasando de 9 a un promedio de ~33 matrículas cerradas en Rosario sobre WhatsApp e Instagram — base técnica que hoy aplicamos en IDO Tech."
        surface="white"
      />

      <section className="border-b border-ido-ink/12 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] font-semibold tracking-[0.15em] text-ido-terracota-text uppercase">
              Guía técnica y casos verificados
            </div>
            <p className="mt-1 text-sm text-ido-slate">
              Conocé en detalle cómo conectamos WhatsApp Cloud API, Whisper y
              CRM sin riesgo de bloqueo ni respuestas frías.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
            <Link
              href="/guias/automatizacion-whatsapp-ia-empresas-argentina"
              className="inline-flex items-center gap-1.5 text-ido-steel transition-colors hover:text-ido-ink"
            >
              <span>Guía WhatsApp IA para Empresas</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/casos"
              className="inline-flex items-center gap-1.5 text-ido-terracota-text transition-colors hover:text-ido-ink"
            >
              <span>Ver casos en producción</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FaqList
        items={AUTOMATION_FAQS}
        kicker="Preguntas sobre Automatizaciones"
        heading="Implementación, audios y derivación a tu equipo"
      />

      <CtaBanner
        title="¿Querés empezar con un piloto calibrado en WhatsApp + CRM?"
        description="Iniciamos con un piloto acotado sobre una línea de productos o unidad de negocio para mapear conversaciones reales, calibrar respuestas y medir oportunidades antes de escalar."
        primaryLabel="Evaluar Piloto WhatsApp"
        service="automatizacion"
      />
    </>
  );
}
