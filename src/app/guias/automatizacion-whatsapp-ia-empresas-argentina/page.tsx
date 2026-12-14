import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  AudioLines,
  CalendarCheck2,
  Check,
  Languages,
  ShieldCheck,
} from "lucide-react";
import { buildGuidePageSchema } from "@/data/seo-schemas";
import type { FaqItem } from "@/data/site-content";
import { PageHero } from "@/components/PageHero";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";

const PAGE_URL =
  "https://www.idotech.com.ar/guias/automatizacion-whatsapp-ia-empresas-argentina";

export const metadata: Metadata = {
  title:
    "Guía de Automatización de WhatsApp con IA para Empresas en Rosario y Argentina — Cloud API, Whisper & CRM | IDO Tech",
  description:
    "Cómo implementar asistentes de WhatsApp 24/7 en empresas de Rosario y Argentina usando WhatsApp Cloud API oficial, transcripción de audios con Whisper, integración con CRM/Calendar y calibración sociolingüística.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "Automatización de WhatsApp con IA para Empresas en Argentina | IDO Tech",
    description:
      "Por qué fallan los bots genéricos y cómo combinar WhatsApp Cloud API, Whisper, CRM y regulación conversacional para cerrar más consultas reales.",
    url: PAGE_URL,
  },
};

const GUIDE_FAQS: FaqItem[] = [
  {
    question: "¿Por qué conviene usar WhatsApp Cloud API oficial y no herramientas no oficiales?",
    answer:
      "Las herramientas basadas en sesiones no oficiales de WhatsApp Web exponen el número comercial a bloqueos y desconexiones. WhatsApp Cloud API oficial de Meta brinda estabilidad, cumplimiento normativo y webhooks seguros para integrar IA, Whisper y CRM sin riesgo operativo.",
  },
  {
    question: "¿El bot puede entender audios reales con modismos argentinos?",
    answer:
      "Sí. Utilizamos transcripción con Whisper combinada con glosarios de negocio y calibración en español rioplatense para interpretar notas de voz extensas, extraer intención comercial y responder en segundos.",
  },
  {
    question: "¿Cómo se evita que el asistente invente precios o prometa condiciones falsas?",
    answer:
      "Aplicamos guardrails estrictos de negocio (reglas de coberturas, horarios, stock y políticas desde fuente oficial), límites de derivación humana cuando falta un dato y Auditoría de Calidad Comunicativa (QA Conversacional) sobre conversaciones reales.",
  },
  {
    question: "¿Se puede conectar con nuestro CRM, planillas o Google Calendar actual?",
    answer:
      "Sí. El asistente consulta disponibilidad y registra leads calificados con contexto completo en Google Calendar, CRM corporativo o sistemas propios mediante APIs y webhooks.",
  },
  {
    question: "¿Conviene empezar automatizando toda la empresa de golpe?",
    answer:
      "No. Recomendamos iniciar con un piloto acotado sobre una línea de servicios o unidad de negocio (o sobre la franja fuera de horario) para validar conversaciones reales antes de escalar.",
  },
];

const SCHEMA = buildGuidePageSchema({
  pageUrl: PAGE_URL,
  headline:
    "Automatización de WhatsApp con IA para Empresas en Rosario y Argentina: Cloud API, Whisper, CRM y Calibración Lingüística",
  description:
    "Arquitectura técnica y regulación sociolingüística para transformar consultas y audios de WhatsApp fuera de horario en ventas o turnos confirmados.",
  breadcrumbs: [
    { name: "Inicio", url: "https://www.idotech.com.ar" },
    {
      name: "Automatizaciones WhatsApp & IA",
      url: "https://www.idotech.com.ar/servicios/automatizacion-whatsapp-ia",
    },
    { name: "Guía WhatsApp IA Empresas", url: PAGE_URL },
  ],
  howToName:
    "Fases para implementar un asistente comercial de WhatsApp con IA sin perder leads",
  howToSteps: [
    {
      name: "Relevar conversaciones reales, audios y objeciones",
      text: "Auditar chats reales de WhatsApp para detectar fricciones, vocabulario del cliente y motivos frecuentes de abandono fuera de horario.",
    },
    {
      name: "Conectar WhatsApp Cloud API, Whisper, CRM y Calendar",
      text: "Implementar la integración oficial con transcripción de notas de voz, reglas determinísticas de negocio y registro automático en agenda o CRM.",
    },
    {
      name: "Calibrar tono sociolingüístico y ejecutar QA conversacional",
      text: "Ajustar voseo profesional cálido, preguntas de calificación y derivación humana fluida con auditorías continuas en producción.",
    },
  ],
  faqs: GUIDE_FAQS,
});

const ARCHITECTURE_PILLARS = [
  {
    icon: <ShieldCheck className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    title: "WhatsApp Cloud API oficial de Meta",
    body: "Operación estable sobre el número comercial de tu empresa sin depender de conectores frágiles de navegador ni arriesgar suspensiones.",
  },
  {
    icon: <AudioLines className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    title: "Transcripción de audios con Whisper",
    body: "Convierte notas de voz enviadas a las 22:40 hs en consultas comprendidas y respondidas en segundos, sin obligar al cliente a escribir.",
  },
  {
    icon: <CalendarCheck2 className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    title: "Integración real con CRM y Google Calendar",
    body: "Valida reglas de cobertura o cupo, agenda reuniones/turnos en franjas reales y deja la ficha completa para el vendedor o asesor.",
  },
  {
    icon: <Languages className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    title: "Calibración sociolingüística y QA continuo",
    body: "Lic. Jorgelina Vernuccio diseña el registro conversacional (voseo profesional cálido, cero tecnicismos fríos) y audita chats reales para sostener la conversión.",
  },
];

export default function GuiaWhatsappIaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />

      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          {
            label: "Automatizaciones WhatsApp & IA",
            href: "/servicios/automatizacion-whatsapp-ia",
          },
          { label: "Guía WhatsApp IA para Empresas" },
        ]}
        kicker="Guía Técnica & Lingüística · Rosario & Argentina"
        title="Automatización de WhatsApp con IA"
        accentTitle="que atiende audios y califica sin sonar robótica"
        subtitle="Por qué los chatbots genéricos hacen perder leads y cómo combinamos WhatsApp Cloud API, Whisper, CRM y calibración sociolingüística."
        actions={[
          {
            label: "Probar Demo Interactiva en vivo",
            href: "/demo-whatsapp",
          },
          {
            label: "Evaluar Piloto para tu Empresa",
            href: "/contacto?servicio=automatizacion",
            variant: "secondary",
            dataService: "automatizacion",
          },
        ]}
      />

      <section className="border-b border-ido-ink/12 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] font-semibold tracking-[0.15em] text-ido-terracota-text uppercase">
              Arquitectura en producción
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ido-ink sm:text-3xl">
              Cuatro piezas clave para pasar de un bot básico a un coequiper 24/7
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {ARCHITECTURE_PILLARS.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-ido-ink/12 bg-ido-cream/35 p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ido-ink/10 bg-white">
                  {item.icon}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ido-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ido-slate">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-ido-ink/12 bg-ido-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-2xl border border-ido-ink/15 bg-ido-ink p-6 text-white lg:grid-cols-12 sm:p-10">
            <div className="lg:col-span-7">
              <div className="font-mono text-[11px] font-semibold tracking-[0.15em] text-ido-terracota-claro uppercase">
                Respaldo previo verificable de ambos socios
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                Resultados concretos en conversación, CRM y cierre
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ido-bruma">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-ido-terracota-claro" aria-hidden="true" />
                  <span>
                    <strong>Trayectoria en IGA Red Internacional (Ing. Francisco Bondino):</strong> optimización del agente comercial Sofía en WhatsApp + Instagram pasando de 9 a ~33 matrículas cerradas promedio en Rosario, con cupo, cobro, matriculación y contrato para firma digital.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-ido-terracota-claro" aria-hidden="true" />
                  <span>
                    <strong>Zellart (Lic. Jorgelina Vernuccio):</strong> calibración lingüística en CRM y chatbot con +20% de conversión comercial medible.
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <Link
                href="/demo-whatsapp"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ido-cream px-5 py-3 text-sm font-semibold text-ido-ink transition-colors hover:bg-white sm:w-auto"
              >
                <span>Abrir simulador interactivo (/demo-whatsapp)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/servicios/automatizacion-whatsapp-ia"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                <span>Ver detalle del servicio Escalón 03</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FaqList
        items={GUIDE_FAQS}
        kicker="Preguntas frecuentes WhatsApp IA"
        heading="Implementación, audios y reglas comerciales"
        surface="white"
      />

      <CtaBanner
        title="¿Querés probar primero con un piloto acotado en tu WhatsApp?"
        description="Definimos un alcance puntual sobre tus consultas y notas de voz reales antes de escalar al resto de tu operación."
        primaryLabel="Evaluar Piloto WhatsApp"
        service="automatizacion"
      />
    </>
  );
}
