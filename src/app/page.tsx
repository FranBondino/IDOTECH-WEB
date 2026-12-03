import React from "react";
import { FAQ_ITEMS, JSON_LD_GRAPH } from "@/data/site-content";
import { HeroMonolithBridge } from "@/components/hero-variants/HeroMonolithBridge";
import { ManifestoSection } from "@/components/ManifestoSection";
import { ServicesEditorialSection } from "@/components/ServicesEditorialSection";
import { TestimonialVideoSection } from "@/components/TestimonialVideoSection";
import { EngineeringCasesSection } from "@/components/EngineeringCasesSection";
import { LightCalibrationShowcase } from "@/components/LightCalibrationShowcase";
import { AboutTeamSection } from "@/components/AboutTeamSection";
import { FaqList } from "@/components/FaqList";
import { CtaBanner } from "@/components/CtaBanner";

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD_GRAPH) }}
      />

      <HeroMonolithBridge />
      <ManifestoSection />
      <ServicesEditorialSection />
      <TestimonialVideoSection
        tone="dark"
        id="testimonio"
        kicker="03 — Testimonio · Caso real"
        showAutomationLink
      />
      <EngineeringCasesSection
        id="casos-ingenieria"
        kicker="04 — Casos reales · Web, SEO/GEO & Bots IA"
        surface="white"
        showSeoLink
      />
      <LightCalibrationShowcase kicker="05 — Ejemplo real · WhatsApp 24/7" />
      <AboutTeamSection showDirectoryLink />

      <FaqList
        items={FAQ_ITEMS}
        kicker="07 — Preguntas frecuentes"
        heading="Dudas habituales antes de empezar"
        surface="cream"
      />

      <CtaBanner
        kicker="Primer paso · Diagnóstico inicial"
        title="Empecemos detectando las oportunidades reales de tu negocio"
        description="Hablá directamente con los socios fundadores desde Rosario, Santa Fe hacia toda Argentina y Latinoamérica. Diagnóstico inicial en menos de una semana."
        primaryLabel="Diagnóstico en menos de una semana"
        service="diagnostico"
      />
    </>
  );
}
