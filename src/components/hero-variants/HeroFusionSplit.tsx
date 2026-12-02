"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, createScope, stagger } from "animejs";
import { ArrowRight } from "lucide-react";
import { BrandIsotype } from "../BrandLogo";

interface FusionCase {
  id: string;
  tab: string;
  codeFile: string;
  codeLines: Array<{ key: string; val: string; comment?: string }>;
  dialogueTag: string;
  dialogueQuote: string;
  outcome: string;
}

const FUSION_CASES: FusionCase[] = [
  {
    id: "seo-geo",
    tab: "01 · SEO + GEO",
    codeFile: "schema.entity.jsonld",
    codeLines: [
      { key: '"@type"', val: '["ProfessionalService", "Organization"]' },
      { key: '"platform"', val: '"Wix / WordPress"', comment: "// 0 migraciones" },
      { key: '"geoIndex"', val: '["Google", "ChatGPT", "Gemini"]' },
      { key: '"auditWindow"', val: '"3–5 días con evidencia"' },
    ],
    dialogueTag: "Respuesta citable en buscadores e IA",
    dialogueQuote:
      "“Tu empresa aparece con autoridad técnica y lenguaje preciso exactamente cuando un decisor busca tu servicio en Google o le pregunta a ChatGPT.”",
    outcome: "Visibilidad orgánica verificable sin rehacer tu plataforma actual",
  },
  {
    id: "whatsapp",
    tab: "02 · WhatsApp 24/7",
    codeFile: "whatsapp.pipeline.ts",
    codeLines: [
      { key: "audioInput", val: 'whisper.transcribe("es-AR")' },
      { key: "tonePolicy", val: 'linguistics.calibrate("B2B_consultivo")' },
      { key: "fallbackMenu", val: "false", comment: "// sin menús fríos" },
      { key: "crmAction", val: 'calendar.scheduleDirect("socios")' },
    ],
    dialogueTag: "Conversación calibrada que cierra reuniones",
    dialogueQuote:
      "“Escuché tu audio: trabajamos directo sobre tu sitio actual sin migraciones forzadas. ¿Agendamos 20 minutos mañana para revisar tu diagnóstico?”",
    outcome: "+20% conversión comercial medible en CRM (caso Zellart)",
  },
  {
    id: "equipos",
    tab: "03 · Formación & ESP",
    codeFile: "capability.program.ts",
    codeLines: [
      { key: "tracks", val: '["Formación IT & IA", "Inglés ESP"]' },
      { key: "simulators", val: '["ModelRouting", "BatchTCO", "AI Evals"]' },
      { key: "executiveEsp", val: '"Propuesta de valor (no inglés general)"' },
      { key: "teamDynamics", val: '"Psicología social aplicada"' },
    ],
    dialogueTag: "Equipos que entienden sistemas y defienden valor",
    dialogueQuote:
      "“Tus PMs y mandos medios toman decisiones de IA con criterio técnico real y defienden la propuesta de valor frente a clientes ES/EN.”",
    outcome: "In-company B2B, mentorías y cohesión productiva de equipos",
  },
];

export function HeroFusionSplit() {
  const [activeId, setActiveId] = useState<string>(FUSION_CASES[0].id);
  const fusionRef = useRef<HTMLDivElement>(null);

  const activeCase =
    FUSION_CASES.find((c) => c.id === activeId) ?? FUSION_CASES[0];

  useEffect(() => {
    const root = fusionRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const scope = createScope({ root }).add(() => {
      animate(".split-code-line", {
        opacity: [0, 1],
        translateX: [-10, 0],
        duration: 420,
        delay: stagger(55),
        ease: "outCubic",
      });
      animate(".split-dialogue-reveal", {
        opacity: [0, 1],
        translateY: [10, 0],
        duration: 480,
        delay: 140,
        ease: "outCubic",
      });
    });

    return () => {
      scope.revert();
    };
  }, [activeId]);

  return (
    <section
      id="inicio"
      className="relative overflow-x-clip border-b border-ido-ink/15 bg-ido-cream"
    >
      <div className="grid lg:grid-cols-12">
        {/* LEFT PLANE: Deep Petroleum #0D2630 — Engineering Gravity */}
        <div className="flex flex-col justify-between bg-ido-ink px-6 pt-12 pb-16 text-white sm:px-10 sm:pt-16 sm:pb-20 lg:col-span-6 lg:py-24 lg:pr-12 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-4 font-mono text-[11px] tracking-[0.15em] uppercase">
              <span className="font-medium text-ido-terracota-claro">
                IDO Tech · Ingeniería de Oportunidades
              </span>
              <span className="text-ido-bruma/80">Rosario, AR</span>
            </div>

            <h1 className="mt-10 text-[2.6rem] leading-[1.0] font-semibold tracking-[-0.04em] text-white sm:text-5xl xl:text-[4.25rem]">
              Sistemas que posicionan.
              <br />
              <span className="text-ido-terracota-claro">
                Lenguaje que convierte.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-[1.65] text-ido-bruma/90 sm:text-lg">
              Unimos ingeniería de software y lingüística aplicada para detectar
              oportunidades ocultas en Google, motores de IA y WhatsApp y
              convertirlas en ventas medibles sin migrar tu plataforma.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-white/12 pt-8">
            <Link
              href="/contacto?servicio=diagnostico"
              data-service="diagnostico"
              className="inline-flex items-center gap-2.5 rounded-lg bg-ido-cream px-6 py-3.5 text-sm font-semibold text-ido-ink transition-colors hover:bg-white"
            >
              <span>Solicitar diagnóstico (3–5 días)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="#servicios"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/8"
            >
              <span>Explorar prácticas</span>
            </a>
          </div>
        </div>

        {/* RIGHT PLANE: Warm Editorial Cream #F7F5F0 — Code -> Dialogue Fusion */}
        <div
          ref={fusionRef}
          className="flex flex-col justify-between bg-ido-cream px-6 py-12 text-ido-ink sm:px-10 sm:py-16 lg:col-span-6 lg:border-l lg:border-ido-ink/12 lg:py-24 lg:pr-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pl-12"
        >
          {/* Scenario Tabs */}
          <div
            role="tablist"
            aria-label="Ejemplos de fusión entre código y diálogo"
            className="flex flex-wrap gap-5 border-b border-ido-ink/12"
          >
            {FUSION_CASES.map((item) => {
              const selected = item.id === activeCase.id;
              return (
                <button
                  key={item.id}
                  id={`split-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`split-panel-${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`-mb-px border-b-2 pb-3 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors ${
                    selected
                      ? "border-ido-terracota font-semibold text-ido-ink"
                      : "border-transparent text-ido-slate hover:text-ido-ink"
                  }`}
                >
                  {item.tab}
                </button>
              );
            })}
          </div>

          <div
            id={`split-panel-${activeCase.id}`}
            role="tabpanel"
            aria-labelledby={`split-tab-${activeCase.id}`}
            className="mt-8 flex flex-1 flex-col justify-between gap-7"
          >
            {/* Upper Band: Structured Engineering Layer */}
            <div className="overflow-hidden rounded-xl border border-ido-ink/15 bg-ido-ink text-ido-cream">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[10.5px] tracking-wider text-ido-bruma/85 uppercase">
                <span>[ Capa de programación</span>
                <span>{activeCase.codeFile}</span>
              </div>
              <div className="space-y-2 p-5 font-mono text-xs leading-relaxed sm:text-[13px]">
                <div className="text-ido-bruma/60">{"{"}</div>
                {activeCase.codeLines.map((line) => (
                  <div
                    key={line.key}
                    className="split-code-line pl-4 break-words"
                  >
                    <span className="text-ido-terracota-claro">{line.key}</span>
                    <span className="text-ido-bruma/70">: </span>
                    <span className="text-white">{line.val}</span>
                    {line.comment && (
                      <span className="ml-2 text-ido-bruma/65">
                        {line.comment}
                      </span>
                    )}
                  </div>
                ))}
                <div className="text-ido-bruma/60">{"}"}</div>
              </div>
            </div>

            {/* Fusion Seam centered on Canonical V2 Pro BrandIsotype */}
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-ido-ink/15" aria-hidden="true" />
              <div className="inline-flex items-center gap-2.5 rounded-full border border-ido-ink/14 bg-white px-3.5 py-1.5">
                <BrandIsotype variant="light" size={24} />
                <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-ido-steel uppercase">
                  Fusión IDO Tech
                </span>
              </div>
              <div className="h-px flex-1 bg-ido-ink/15" aria-hidden="true" />
            </div>

            {/* Lower Band: Human Calibrated Dialogue */}
            <div className="split-dialogue-reveal">
              <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                {activeCase.dialogueTag}
              </div>
              <p className="mt-3 font-display text-xl leading-[1.32] font-medium tracking-[-0.02em] text-ido-ink sm:text-[1.45rem]">
                {activeCase.dialogueQuote}
              </p>
              <div className="mt-5 border-t border-ido-ink/12 pt-3.5 font-mono text-[11px] font-medium text-ido-steel">
                Resultado → {activeCase.outcome}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
