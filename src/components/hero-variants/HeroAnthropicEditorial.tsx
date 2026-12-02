"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, createScope, stagger } from "animejs";
import { ArrowRight } from "lucide-react";
import { BrandIsotype } from "../BrandLogo";

interface EditorialSpecimen {
  id: string;
  tab: string;
  codeHeader: string;
  codeLines: string[];
  humanHeader: string;
  humanQuote: string;
  outcome: string;
}

const SPECIMENS: EditorialSpecimen[] = [
  {
    id: "seo",
    tab: "SEO / GEO",
    codeHeader: "[ arquitectura semántica",
    codeLines: [
      'entity: "IDO Tech · Rosario, AR"',
      'cms_migration: false',
      'targets: ["Google", "ChatGPT", "Gemini"]',
      'entry: "Diagnóstico 3–5 días"',
    ],
    humanHeader: "diálogo citable en buscadores e IA",
    humanQuote:
      "“Tu empresa deja de depender de la suerte: buscadores y asistentes de IA leen tu propuesta con claridad y recomiendan tu firma sin migrar tu sitio.”",
    outcome: "Visibilidad orgánica verificable sobre tu plataforma vigente",
  },
  {
    id: "wa",
    tab: "WhatsApp IA",
    codeHeader: "[ canal whisper + lingüística",
    codeLines: [
      'voice_note: whisper.transcribe("es-AR")',
      'tone: linguistics.calibrate("B2B")',
      'calendar: google.bookWithFounders()',
      'availability: "24/7"',
    ],
    humanHeader: "conversación humana que agenda reuniones",
    humanQuote:
      "“Escuché tu nota de voz: trabajamos sobre tu plataforma actual sin rehacerla. Si te parece, reservo 20 minutos para ver el diagnóstico en vivo.”",
    outcome: "+20% conversión comercial medible en CRM (caso Zellart)",
  },
  {
    id: "esp",
    tab: "Equipos ESP / IA",
    codeHeader: "[ formación it & inglés esp",
    codeLines: [
      'simulators: ["ModelRouting", "BatchTCO"]',
      'evals: "Tríada RAG · Observabilidad"',
      'english: "ESP Propuesta de Valor"',
      'teams: "Dinámicas psicosociales"',
    ],
    humanHeader: "criterio técnico y comunicación ejecutiva",
    humanQuote:
      "“No son clases generales de inglés ni charlas teóricas: entrenamos a mandos medios y PMs para decidir sobre IA y defender su propuesta de valor.”",
    outcome: "Programas B2B in-company y mentorías 1-a-1 / cohortes",
  },
];

export function HeroAnthropicEditorial() {
  const [activeId, setActiveId] = useState<string>(SPECIMENS[0].id);
  const specimenRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);

  const active = SPECIMENS.find((s) => s.id === activeId) ?? SPECIMENS[0];

  useEffect(() => {
    const mark = markRef.current;
    if (!mark) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const pulse = animate(mark, {
      scale: [1, 1.045, 1],
      duration: 2800,
      loop: true,
      ease: "inOutSine",
    });

    return () => {
      pulse.revert();
    };
  }, []);

  useEffect(() => {
    const root = specimenRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const scope = createScope({ root }).add(() => {
      animate(".ed-specimen-item", {
        opacity: [0, 1],
        translateY: [8, 0],
        duration: 420,
        delay: stagger(55),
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
      className="relative overflow-x-clip border-b border-ido-ink/12 bg-ido-cream"
    >
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6 sm:pt-14 sm:pb-28 lg:px-8 lg:pt-16 lg:pb-32">
        {/* Top Architectural Hairline */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ido-ink/10 pb-4 font-mono text-[11px] tracking-[0.15em] uppercase">
          <span className="font-medium text-ido-terracota-text">
            IDO Tech — Ingeniería de Oportunidades
          </span>
          <span className="text-ido-slate">
            Rosario, Santa Fe · Argentina, LATAM &amp; ES/EN
          </span>
        </div>

        {/* Monumental Typographic Lockup integrating [ + Canonical V2 Pro Mark */}
        <div className="py-10 sm:py-14 lg:py-16">
          <h1 className="text-[2.55rem] leading-[0.98] font-semibold tracking-[-0.044em] text-ido-ink sm:text-6xl lg:text-[5.15rem]">
            <span className="block">
              <span
                aria-hidden="true"
                className="mr-2 font-mono font-normal text-ido-steel sm:mr-3"
              >
                [
              </span>
              <span>Sistemas que posicionan.</span>
            </span>
            <span className="mt-2 flex flex-wrap items-center gap-3 text-ido-steel sm:mt-3 sm:gap-5 lg:pl-16">
              <span>Lenguaje que convierte.</span>
              <span
                ref={markRef}
                className="inline-flex shrink-0 items-center justify-center rounded-xl border border-ido-ink/12 bg-white px-2.5 py-2"
              >
                <BrandIsotype variant="light" size={40} />
              </span>
            </span>
          </h1>
        </div>

        {/* Asymmetric Lower Split: Thesis/CTAs Left | Borderless Code <-> Dialogue Specimen Right */}
        <div className="grid items-start gap-12 border-t border-ido-ink/14 pt-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-base leading-[1.68] text-ido-slate sm:text-lg">
              Unimos ingeniería de software y lingüística aplicada para detectar
              oportunidades ocultas en Google, motores de IA y WhatsApp,
              convirtiéndolas en ventas medibles sin migrar tu plataforma.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contacto?servicio=diagnostico"
                data-service="diagnostico"
                className="inline-flex items-center gap-2.5 rounded-lg bg-ido-ink px-6 py-3.5 text-sm font-semibold text-ido-cream transition-colors hover:bg-ido-steel"
              >
                <span>Solicitar diagnóstico (3–5 días)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#servicios"
                className="inline-flex items-center gap-2 rounded-lg border border-ido-ink/20 px-6 py-3.5 text-sm font-semibold text-ido-ink transition-colors hover:border-ido-ink hover:bg-ido-ink/[0.03]"
              >
                <span>Explorar prácticas</span>
              </a>
            </div>
          </div>

          <div
            ref={specimenRef}
            className="lg:col-span-7 lg:border-l lg:border-ido-ink/12 lg:pl-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ido-ink/12 pb-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-ido-slate uppercase">
                Fusión en vivo · De la arquitectura al diálogo
              </span>

              <div
                role="tablist"
                aria-label="Ejemplos editoriales de código y diálogo"
                className="flex flex-wrap gap-5"
              >
                {SPECIMENS.map((sp) => {
                  const selected = sp.id === active.id;
                  return (
                    <button
                      key={sp.id}
                      id={`ed-tab-${sp.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`ed-panel-${sp.id}`}
                      onClick={() => setActiveId(sp.id)}
                      className={`-mb-[13px] border-b-2 pb-3 font-mono text-[11px] tracking-wider uppercase transition-colors ${
                        selected
                          ? "border-ido-terracota font-semibold text-ido-ink"
                          : "border-transparent text-ido-slate hover:text-ido-ink"
                      }`}
                    >
                      {sp.tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              id={`ed-panel-${active.id}`}
              role="tabpanel"
              aria-labelledby={`ed-tab-${active.id}`}
              className="mt-7 grid gap-8 sm:grid-cols-2"
            >
              {/* Sub-column A: Structured Code */}
              <div>
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-steel uppercase">
                  {active.codeHeader}
                </div>
                <div className="mt-4 divide-y divide-ido-ink/10 border-t border-b border-ido-ink/10 font-mono text-xs leading-relaxed text-ido-ink">
                  {active.codeLines.map((line) => (
                    <div key={line} className="ed-specimen-item py-2.5 break-words">
                      {line}
                    </div>
                  ))}
                </div>
              </div>

              {/* Sub-column B: Human Calibrated Dialogue */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                    {active.humanHeader}
                  </div>
                  <p className="ed-specimen-item mt-4 font-display text-lg leading-[1.35] font-medium text-ido-ink">
                    {active.humanQuote}
                  </p>
                </div>

                <div className="mt-5 border-t border-ido-ink/10 pt-3 font-mono text-[11px] text-ido-steel">
                  → {active.outcome}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
