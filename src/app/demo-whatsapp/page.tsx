import type { Metadata } from "next";
import React from "react";
import { AudioLines, CalendarCheck2, ShieldCheck } from "lucide-react";
import { ORGANIZATION_NODE, ORGANIZATION_REF, buildBreadcrumbSchema } from "@/data/seo-schemas";
import { PageHero } from "@/components/PageHero";
import { ClinicWhatsappSimulator } from "@/components/ClinicWhatsappSimulator";
import { CtaBanner } from "@/components/CtaBanner";

const PAGE_URL = "https://www.idotech.com.ar/demo-whatsapp";

export const metadata: Metadata = {
  title:
    "Demo Interactiva Bot WhatsApp con IA, Whisper y Calendar en Rosario y Argentina | IDO Tech",
  description:
    "Simulador en vivo 100% anonimizado de asistente comercial en WhatsApp con IA en Rosario y Argentina: filtro de coberturas por profesional, notas de voz con Whisper, guardrails clínicos y sincronización con Google Calendar y CRM.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title:
      "Demo Interactiva Bot WhatsApp con IA, Audios Whisper & Calendar | IDO Tech",
    description:
      "Probá en vivo cómo un asistente calibrado filtra coberturas, transcribe audios y agenda turnos reales en Google Calendar.",
    url: PAGE_URL,
  },
};

const DEMO_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    ORGANIZATION_NODE,
    buildBreadcrumbSchema([
      { name: "Inicio", url: "https://www.idotech.com.ar" },
      { name: "Automatizaciones WhatsApp & IA", url: "https://www.idotech.com.ar/servicios/automatizacion-whatsapp-ia" },
      { name: "Demo Interactiva WhatsApp IA", url: PAGE_URL },
    ]),
    {
      "@type": "WebApplication",
      "@id": `${PAGE_URL}#app`,
      name: "Simulador Interactivo de Admisión y Turnos por WhatsApp — IDO Tech",
      url: PAGE_URL,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      provider: ORGANIZATION_REF,
      description:
        "Demostración interactiva anonimizada de automatización de WhatsApp con transcripción de audios Whisper, matriz de coberturas, derivación humana y agenda en tiempo real.",
    },
  ],
};

const ADAPTATION_STEPS = [
  {
    icon: <ShieldCheck className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    title: "1. Reglas de negocio y guardrails",
    body: "Mapeamos cartillas, precios, excepciones por profesional y límites de seguridad (qué responde la IA y qué deriva de inmediato a tu equipo o guardia).",
  },
  {
    icon: <AudioLines className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    title: "2. Calibración lingüística y audios Whisper",
    body: "Lic. Jorgelina Vernuccio diseña guiones cálidos en español rioplatense o inglés corporativo y activa transcripción de notas de voz largas.",
  },
  {
    icon: <CalendarCheck2 className="h-5 w-5 text-ido-steel" aria-hidden="true" />,
    title: "3. Conexión real a agenda, planillas o CRM",
    body: "Conectamos el asistente a WhatsApp Cloud API oficial, Google Calendar, planillas operativas o el turnero y CRM que ya utiliza tu empresa.",
  },
];

export default function DemoWhatsappPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(DEMO_SCHEMA) }}
      />

      <PageHero
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          {
            label: "Automatizaciones WhatsApp & IA",
            href: "/servicios/automatizacion-whatsapp-ia",
          },
          { label: "Demo Interactiva" },
        ]}
        kicker="Demo en vivo anonimizada · Arquitectura IDO Tech"
        title="Simulador de Asistente WhatsApp IA"
        accentTitle="para Centros Médicos y Empresas"
        subtitle="Probá en primera persona cómo responde un agente calibrado por ingeniería y lingüística aplicada sobre un caso ficticio multi-especialidad, con matriz de coberturas, notas de voz y sincronización de turnos."
        actions={[
          {
            label: "Evaluar Piloto para tu Negocio",
            href: "/contacto?servicio=automatizacion",
            dataService: "automatizacion",
          },
          {
            label: "Ver Servicio Completo 24/7",
            href: "/servicios/automatizacion-whatsapp-ia",
            variant: "secondary",
          },
        ]}
      />

      <ClinicWhatsappSimulator
        id="simulador-vivo"
        surface="white"
        showStandaloneLink={false}
      />

      <section className="border-b border-ido-line bg-ido-cream py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
              Implementación a medida
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ido-ink sm:text-3xl">
              Cómo adaptamos esta arquitectura a tu operación real
            </h2>
          </div>

          <div className="mt-8 grid gap-px border border-ido-line bg-ido-line md:grid-cols-3">
            {ADAPTATION_STEPS.map((step) => (
              <div key={step.title} className="bg-white p-6">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ido-line bg-ido-cream">
                  {step.icon}
                </div>
                <h3 className="mt-4 text-base font-semibold text-ido-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ido-slate">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="¿Querés un simulador o piloto real con las reglas de tu negocio?"
        description="Empezamos con un diagnóstico en menos de una semana para relevar tus consultas reales de WhatsApp, definir guardrails y conectar agenda o CRM sin frenar tu operatoria."
        primaryLabel="Solicitar Piloto WhatsApp IA"
        service="automatizacion"
      />
    </>
  );
}
