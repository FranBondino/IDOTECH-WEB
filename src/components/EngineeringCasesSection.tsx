"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BotMessageSquare,
  Check,
  CreditCard,
  FileSignature,
  Globe2,
  Layers3,
  MessageSquare,
  Search,
  Sparkles,
  UserCheck,
  Workflow,
} from "lucide-react";
import {
  ENGINEERING_CASES,
  type CaseScreenshot,
  type EngineeringCase,
} from "@/data/cases-content";
import { EDITORIAL_EASE, Reveal } from "./MotionPrimitives";
import { InstagramMark } from "./InstagramMark";

type DossierTabId = "trabajo" | "landings" | "flujo" | "queries";

type VisualTab =
  | { kind: "flow"; id: string; tabLabel: string; path: string }
  | {
      kind: "image";
      id: string;
      tabLabel: string;
      path: string;
      shot: CaseScreenshot;
    }
  | { kind: "evidence"; id: string; tabLabel: string; path: string };

const FLOW_STAGE_ICONS = [
  MessageSquare,
  Search,
  CreditCard,
  UserCheck,
  FileSignature,
];

function CaseDossierCard({
  item,
  index,
}: {
  item: EngineeringCase;
  index: number;
}) {
  const reduced = useReducedMotion();
  const hasFlowDiagram = Boolean(item.flowStages && item.flowStages.length > 0);
  const aiQueries = item.queries.filter((q) => q.source === "Búsqueda IA (GEO)");
  const gscQueries = item.queries.filter(
    (q) => q.source === "Google Search Console"
  );
  const hasEvidence = item.queries.length > 0;

  const [shotIdx, setShotIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<DossierTabId>("trabajo");
  const [evidenceMode, setEvidenceMode] = useState<"ai" | "gsc">(
    aiQueries.length > 0 ? "ai" : "gsc"
  );
  const [activeAiIdx, setActiveAiIdx] = useState(0);

  const visualTabs: VisualTab[] = [
    ...(hasFlowDiagram
      ? [
          {
            kind: "flow" as const,
            id: "flow-diagram",
            tabLabel: "01 Flujo Sofía (WA + IG)",
            path: "bot-sofia · WhatsApp + Instagram",
          },
        ]
      : []),
    ...item.screenshots.map((s) => ({
      kind: "image" as const,
      id: s.id,
      tabLabel: s.tabLabel,
      path: s.livePath,
      shot: s,
    })),
    ...(hasEvidence
      ? [
          {
            kind: "evidence" as const,
            id: "evidence-queries",
            tabLabel: item.gscSnapshot
              ? "04 Evidencia GSC & IA"
              : "04 Citaciones IA (GEO)",
            path: item.gscSnapshot
              ? `${item.domain} · GSC API & IA`
              : `${item.domain} · Búsqueda IA (GEO)`,
          },
        ]
      : []),
  ];

  const activeVisual = visualTabs[shotIdx] ?? visualTabs[0];
  const evidenceTabIdx = visualTabs.findIndex((t) => t.kind === "evidence");
  const selectedAi = aiQueries[activeAiIdx] ?? aiQueries[0];
  const activeChromePath = activeVisual?.path ?? item.domain;

  const tabs: Array<{ id: DossierTabId; label: string }> = [
    {
      id: "trabajo",
      label:
        item.id === "dossoles"
          ? "SEO, GEO & E-commerce"
          : item.id === "iga-sofia"
            ? "Arquitectura & Alcance"
            : "Web, SEO & GEO",
    },
    ...(item.flowStages?.length
      ? [
          {
            id: "flujo" as const,
            label: `Flujo en ${item.flowStages.length} etapas`,
          },
        ]
      : []),
    ...(item.landings?.length
      ? [
          {
            id: "landings" as const,
            label: `${item.landings.length} Landings creadas`,
          },
        ]
      : []),
    ...(item.queries.length > 0
      ? [
          {
            id: "queries" as const,
            label: "Queries Google & IA",
          },
        ]
      : []),
  ];

  return (
    <Reveal delay={0.06 * index} y={18}>
      <article className="overflow-hidden rounded-2xl border border-ido-ink/15 bg-white shadow-ido-xs">
        {/* Top Architectural Header Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-ido-ink/12 bg-ido-cream/55 px-5 py-5 sm:flex-row sm:items-center sm:px-8">
          <div className="min-w-0">
            <div className="font-mono text-[10.5px] font-semibold tracking-[0.15em] text-ido-terracota-text uppercase">
              {item.code}
            </div>
            <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-2xl">
              {item.title}
            </h3>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ido-slate">
              <span>{item.sectorLocation}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span className="font-medium text-ido-steel">{item.lead}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
            {(item.id === "dossoles" || item.id === "impoacuatiq") && (
              <Link
                href={
                  item.id === "dossoles"
                    ? "/casos/dos-soles"
                    : "/casos/impoacuatiq"
                }
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-ido-ink px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-ido-steel"
              >
                <span>Leer caso técnico completo</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}
            {item.instagramUrl && item.instagramHandle && (
              <a
                href={item.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-ido-ink/18 bg-white px-3.5 py-2 font-mono text-xs font-semibold text-ido-ink transition-colors hover:border-ido-terracota-text hover:text-ido-terracota-text"
              >
                <InstagramMark className="h-3.5 w-3.5 text-ido-terracota-text" />
                <span>{item.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-ido-ink/18 bg-white px-3.5 py-2 font-mono text-xs font-semibold text-ido-ink transition-colors hover:border-ido-steel hover:text-ido-steel"
            >
              <Globe2 className="h-3.5 w-3.5 text-ido-steel" aria-hidden="true" />
              <span>{item.domain}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Main 2-Column Dossier Content */}
        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:gap-8">
          {/* Left: Real Live Visual Evidence */}
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-ido-ink/15 bg-ido-ink shadow-ido-sm">
              {/* Architectural Chrome Header */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#081920] px-3.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] text-ido-bruma/90">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-ido-terracota"
                    aria-hidden="true"
                  />
                  <span className="truncate">{activeChromePath}</span>
                </div>
                <span className="shrink-0 font-mono text-[10px] tracking-wider text-white/60 uppercase">
                  {activeVisual.kind === "image"
                    ? "Captura real"
                    : activeVisual.kind === "flow"
                      ? "Flujo en producción"
                      : "Evidencia verificada"}
                </span>
              </div>

              <div
                id={`${item.id}-shot-panel`}
                role="tabpanel"
                aria-labelledby={`${item.id}-shot-tab-${shotIdx}`}
                className={`relative w-full overflow-hidden bg-[#0D2630] ${
                  activeVisual.kind === "image"
                    ? "aspect-[16/10]"
                    : activeVisual.kind === "flow"
                      ? "min-h-[340px] sm:aspect-[16/10]"
                      : "min-h-[360px]"
                }`}
              >
                <AnimatePresence mode="wait">
                  {activeVisual.kind === "image" ? (
                    <motion.img
                      key={activeVisual.shot.src}
                      src={activeVisual.shot.src}
                      alt={activeVisual.shot.alt}
                      width={1200}
                      height={750}
                      loading="lazy"
                      initial={reduced ? false : { opacity: 0.35 }}
                      animate={{ opacity: 1 }}
                      exit={reduced ? undefined : { opacity: 0.35 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : activeVisual.kind === "flow" ? (
                    <motion.div
                      key="flow-diagram"
                      initial={reduced ? false : { opacity: 0.35 }}
                      animate={{ opacity: 1 }}
                      exit={reduced ? undefined : { opacity: 0.35 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                      className="flex h-full flex-col justify-between bg-[#081920] p-4 sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                        <div className="inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-ido-terracota-claro uppercase">
                          <BotMessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Sofía · Bot de Ventas IGA</span>
                        </div>
                        <span className="font-mono text-[10px] text-ido-bruma/80">
                          WhatsApp + Instagram · Múltiples filiales
                        </span>
                      </div>

                      <div className="my-auto grid grid-cols-1 gap-2 py-2 sm:grid-cols-2">
                        {(item.flowStages ?? []).map((stage, sIdx) => {
                          const Icon = FLOW_STAGE_ICONS[sIdx] ?? Workflow;
                          const isLast = sIdx === (item.flowStages?.length ?? 0) - 1;
                          return (
                            <div
                              key={stage.step}
                              className={`flex items-start gap-2.5 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-2 ${
                                isLast ? "sm:col-span-2" : ""
                              }`}
                            >
                              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border border-white/15 bg-[#0D2630] text-ido-terracota-claro">
                                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                              </div>
                              <div className="min-w-0">
                                <div className="font-mono text-[10px] font-semibold text-ido-bruma/85">
                                  {stage.step} · {stage.channel}
                                </div>
                                <div className="text-xs font-semibold text-white">
                                  {stage.title}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2 font-mono text-[10.5px] text-ido-bruma/85">
                        <span>Sede Rosario: 9 -&gt; ~33 matrículas promedio</span>
                        <span className="text-ido-terracota-claro">Cierre completo sin carga manual</span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="evidence-panel"
                      initial={reduced ? false : { opacity: 0.35 }}
                      animate={{ opacity: 1 }}
                      exit={reduced ? undefined : { opacity: 0.35 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                      className="flex h-full min-h-[360px] flex-col justify-between gap-3 bg-[#081920] p-4 sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                        <div className="inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold tracking-[0.12em] text-ido-terracota-claro uppercase">
                          {evidenceMode === "gsc" ? (
                            <Search className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>
                            {evidenceMode === "gsc"
                              ? "Google Search Console · API"
                              : "Citaciones IA verificadas"}
                          </span>
                        </div>

                        {gscQueries.length > 0 && item.gscSnapshot && (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setEvidenceMode("ai")}
                              className={`rounded border px-2 py-1 font-mono text-[10px] font-semibold transition-colors ${
                                evidenceMode === "ai"
                                  ? "border-ido-terracota bg-ido-terracota/20 text-ido-terracota-claro"
                                  : "border-white/15 bg-white/[0.04] text-ido-bruma hover:text-white"
                              }`}
                            >
                              Citaciones IA
                            </button>
                            <button
                              type="button"
                              onClick={() => setEvidenceMode("gsc")}
                              className={`rounded border px-2 py-1 font-mono text-[10px] font-semibold transition-colors ${
                                evidenceMode === "gsc"
                                  ? "border-ido-terracota bg-ido-terracota/20 text-ido-terracota-claro"
                                  : "border-white/15 bg-white/[0.04] text-ido-bruma hover:text-white"
                              }`}
                            >
                              Search Console API
                            </button>
                          </div>
                        )}
                      </div>

                      {evidenceMode === "ai" && selectedAi ? (
                        <div className="flex flex-1 flex-col justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {aiQueries.map((aq, aIdx) => {
                              const isCurrent = aIdx === activeAiIdx;
                              return (
                                <button
                                  key={aq.query}
                                  type="button"
                                  onClick={() => setActiveAiIdx(aIdx)}
                                  className={`rounded border px-2 py-1 font-mono text-[10px] font-semibold transition-colors ${
                                    isCurrent
                                      ? "border-ido-bruma bg-white text-ido-ink"
                                      : "border-white/15 bg-white/[0.04] text-ido-bruma hover:text-white"
                                  }`}
                                >
                                  {`Q${aIdx + 1}`}
                                </button>
                              );
                            })}
                            <span className="font-mono text-[10px] text-ido-bruma/80">
                              Consulta sin marca verificada
                            </span>
                          </div>

                          <div className="rounded-lg border border-white/12 bg-[#0D2630] px-3 py-2">
                            <div className="font-mono text-[10px] tracking-wider text-ido-bruma/75 uppercase">
                              Prompt / Query
                            </div>
                            <div className="mt-0.5 font-mono text-xs font-semibold break-words text-white">
                              “{selectedAi.query}”
                            </div>
                          </div>

                          {selectedAi.screenshotSrc ? (
                            <div className="overflow-hidden rounded-lg border border-white/15 bg-black/30">
                              <img
                                src={selectedAi.screenshotSrc}
                                alt={selectedAi.screenshotAlt ?? selectedAi.query}
                                width={1200}
                                height={750}
                                loading="lazy"
                                className="h-auto w-full object-contain"
                              />
                            </div>
                          ) : (
                            <div className="flex-1 rounded-lg border border-white/12 bg-white/[0.04] p-3.5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-mono text-[10px] tracking-wider text-ido-bruma uppercase">
                                  Respuesta verificada sin marca
                                </span>
                                <span className="font-mono text-[10px] font-semibold text-ido-terracota-claro">
                                  {selectedAi.badge}
                                </span>
                              </div>
                              <p className="mt-2 text-xs leading-relaxed text-ido-cream/95">
                                {selectedAi.verbatimExcerpt ?? selectedAi.note}
                              </p>
                              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2">
                                <span className="inline-flex items-center gap-1.5 rounded bg-[#0D2630] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-ido-terracota-claro">
                                  [1] {selectedAi.citedDomain ?? item.domain}
                                </span>
                                <span className="font-mono text-[10px] text-ido-bruma/80">
                                  Fuente principal citada
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      ) : item.gscSnapshot ? (
                        <div className="flex flex-1 flex-col justify-between gap-3">
                          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                            <div className="rounded border border-white/12 bg-white/[0.04] px-2.5 py-2">
                              <div className="font-mono text-sm font-bold text-white">
                                {item.gscSnapshot.impressions28d}
                              </div>
                              <div className="font-mono text-[10px] text-ido-bruma/80">
                                Impresiones 28d
                              </div>
                            </div>
                            <div className="rounded border border-white/12 bg-white/[0.04] px-2.5 py-2">
                              <div className="font-mono text-sm font-bold text-white">
                                {item.gscSnapshot.clicks28d}
                              </div>
                              <div className="font-mono text-[10px] text-ido-bruma/80">
                                Clics 28d
                              </div>
                            </div>
                            <div className="rounded border border-white/12 bg-white/[0.04] px-2.5 py-2">
                              <div className="font-mono text-sm font-bold text-ido-terracota-claro">
                                {item.gscSnapshot.avgPosition}
                              </div>
                              <div className="font-mono text-[10px] text-ido-bruma/80">
                                Pos. media
                              </div>
                            </div>
                            <div className="rounded border border-white/12 bg-white/[0.04] px-2.5 py-2">
                              <div className="font-mono text-[11px] font-bold text-white">
                                {item.gscSnapshot.sitemapsStatus}
                              </div>
                              <div className="font-mono text-[10px] text-ido-bruma/80">
                                Sitemaps
                              </div>
                            </div>
                          </div>

                          <div className="overflow-x-auto rounded-lg border border-white/12 bg-[#0D2630]/80">
                            <table className="w-full text-left font-mono text-[11px]">
                              <thead className="border-b border-white/10 text-[10px] text-ido-bruma/75 uppercase">
                                <tr>
                                  <th className="px-3 py-2 font-semibold">Query sin marca</th>
                                  <th className="px-2.5 py-2 text-right font-semibold">Pos.</th>
                                  <th className="px-2.5 py-2 text-right font-semibold">Impr.</th>
                                  <th className="px-3 py-2 text-right font-semibold">CTR</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-white/8 text-ido-cream/95">
                                {gscQueries.slice(0, 7).map((gq) => (
                                  <tr key={gq.query}>
                                    <td className="px-3 py-1.5 font-medium text-white">
                                      {gq.query}
                                    </td>
                                    <td className="px-2.5 py-1.5 text-right font-semibold text-ido-terracota-claro">
                                      {gq.gscMetrics?.position ?? "-"}
                                    </td>
                                    <td className="px-2.5 py-1.5 text-right text-ido-bruma">
                                      {gq.gscMetrics?.impressions ?? "-"}
                                    </td>
                                    <td className="px-3 py-1.5 text-right text-ido-bruma">
                                      {gq.gscMetrics?.ctr ?? "-"}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-ido-bruma/80">
                            <span>Propiedad: {item.gscSnapshot.property}</span>
                            <span>{item.gscSnapshot.dateRange}</span>
                          </div>
                        </div>
                      ) : null}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Capture Switcher Tabs */}
            <div className="space-y-2.5">
              <div
                role="tablist"
                aria-label={`Vistas verificadas de ${item.brand}`}
                className="flex flex-wrap gap-2"
              >
                {visualTabs.map((vTab, idx) => {
                  const selected = idx === shotIdx;
                  return (
                    <button
                      key={vTab.id}
                      id={`${item.id}-shot-tab-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`${item.id}-shot-panel`}
                      onClick={() => setShotIdx(idx)}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                        selected
                          ? "border-ido-ink bg-ido-ink text-white"
                          : "border-ido-ink/15 bg-ido-cream/70 text-ido-slate hover:border-ido-ink/35 hover:text-ido-ink"
                      }`}
                    >
                      {vTab.tabLabel}
                    </button>
                  );
                })}
              </div>
              <p className="text-xs leading-relaxed text-ido-slate">
                {activeVisual.kind === "image"
                  ? activeVisual.shot.caption
                  : activeVisual.kind === "flow"
                    ? "Flujo transaccional en vivo de Sofía: responde por WhatsApp e Instagram, consulta cupo real, cobra en línea, matricula al alumno y envía el contrato para firma digital."
                    : item.gscSnapshot
                      ? "Evidencia auditada desde la API oficial de Google Search Console (28 días) y consultas en vivo sin marca en motores de IA."
                      : "Respuestas verificadas en búsquedas sin marca en motores de IA donde impoacuatiq.com.ar aparece citado como fuente principal [1]."}
              </p>
            </div>
          </div>

          {/* Right: Summary, 4 Verified Metrics & Interactive Technical Evidence */}
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-6">
            <div className="space-y-5">
              <p className="text-sm leading-relaxed text-ido-slate sm:text-[15px]">
                {item.summary}
              </p>

              {/* 4-Cell Hairline Impact Grid */}
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-ido-ink/15 bg-ido-ink/12 sm:grid-cols-2">
                {item.metrics.map((metric) => (
                  <div key={metric.label} className="bg-ido-cream/40 p-4">
                    <div className="font-mono text-2xl font-bold tracking-tight text-ido-ink">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-ido-steel">
                      {metric.label}
                    </div>
                    <div className="mt-1 font-mono text-[11px] leading-snug text-ido-slate">
                      {metric.detail}
                    </div>
                  </div>
                ))}
              </div>

              {/* Inner Evidence Tabs */}
              <div>
                <div
                  role="tablist"
                  aria-label={`Detalle técnico de ${item.brand}`}
                  className="no-scrollbar flex flex-nowrap gap-4 overflow-x-auto border-b border-ido-ink/12 sm:gap-6"
                >
                  {tabs.map((tab) => {
                    const selected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        id={`${item.id}-tab-${tab.id}`}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-controls={`${item.id}-panel-${tab.id}`}
                        onClick={() => setActiveTab(tab.id)}
                        className={`-mb-px shrink-0 border-b-2 py-2.5 font-mono text-[11px] tracking-wider whitespace-nowrap uppercase transition-colors ${
                          selected
                            ? "border-ido-terracota font-semibold text-ido-ink"
                            : "border-transparent text-ido-slate hover:text-ido-ink"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div
                  id={`${item.id}-panel-${activeTab}`}
                  role="tabpanel"
                  aria-labelledby={`${item.id}-tab-${activeTab}`}
                  className="pt-4"
                >
                  {activeTab === "trabajo" && (
                    <ul className="space-y-2.5 text-sm leading-relaxed text-ido-ink">
                      {item.workBullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-ido-steel"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {activeTab === "flujo" && item.flowStages && (
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-medium text-ido-slate">
                        <Workflow className="h-3.5 w-3.5 text-ido-steel" aria-hidden="true" />
                        <span>
                          Flujo comercial completo en WhatsApp e Instagram (punta a punta)
                        </span>
                      </div>
                      <div className="divide-y divide-ido-ink/10 rounded-xl border border-ido-ink/12 bg-ido-cream/35">
                        {item.flowStages.map((stage) => (
                          <div key={stage.step} className="px-3.5 py-2.5">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <span className="font-mono text-xs font-semibold text-ido-ink">
                                {stage.step} · {stage.title}
                              </span>
                              <span className="font-mono text-[10.5px] font-semibold text-ido-terracota-text">
                                {stage.channel}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-ido-slate">
                              {stage.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "landings" && item.landings && (
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-medium text-ido-slate">
                        <Layers3 className="h-3.5 w-3.5 text-ido-steel" aria-hidden="true" />
                        <span>
                          Landings indexadas en Google Search Console (últimos 28 días)
                        </span>
                      </div>
                      <div className="divide-y divide-ido-ink/10 rounded-xl border border-ido-ink/12 bg-ido-cream/35">
                        {item.landings.map((row) => (
                          <div key={row.path} className="px-3.5 py-2.5">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <span className="font-mono text-xs font-semibold break-all text-ido-ink">
                                {row.path}
                              </span>
                              <span className="font-mono text-[10.5px] font-semibold text-ido-terracota-text">
                                {row.metrics}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-ido-slate">
                              {row.role}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "queries" && (
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-medium text-ido-slate">
                          <Search className="h-3.5 w-3.5 text-ido-steel" aria-hidden="true" />
                          <span>
                            Queries reales verificadas en Search Console y citaciones IA sin marca
                          </span>
                        </div>
                        {evidenceTabIdx >= 0 && gscQueries.length > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setShotIdx(evidenceTabIdx);
                              setEvidenceMode("gsc");
                            }}
                            className="font-mono text-[10.5px] font-semibold text-ido-steel underline-offset-2 hover:text-ido-ink hover:underline"
                          >
                            Ver tabla GSC en visor
                          </button>
                        )}
                      </div>
                      <div className="space-y-2">
                        {item.queries.map((q) => {
                          const aiIdx = aiQueries.findIndex(
                            (aq) => aq.query === q.query
                          );
                          return (
                            <div
                              key={q.query}
                              className="rounded-xl border border-ido-ink/12 bg-ido-cream/35 px-3.5 py-2.5"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-mono text-xs font-semibold break-words text-ido-ink">
                                  “{q.query}”
                                </span>
                                <span
                                  className={`inline-flex shrink-0 items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                                    q.source === "Búsqueda IA (GEO)"
                                      ? "bg-ido-ink text-ido-terracota-claro"
                                      : "bg-ido-mist text-ido-steel"
                                  }`}
                                >
                                  {q.source === "Búsqueda IA (GEO)" && (
                                    <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                                  )}
                                  <span>{q.badge}</span>
                                </span>
                              </div>
                              <p className="mt-1 text-xs leading-snug text-ido-slate">
                                {q.note}
                              </p>
                              {q.verbatimExcerpt && (
                                <blockquote className="mt-2 border-l-2 border-ido-terracota/70 bg-white/80 py-1.5 pr-2.5 pl-2.5 text-[11.5px] leading-relaxed text-ido-ink/90">
                                  {q.verbatimExcerpt}
                                </blockquote>
                              )}
                              {evidenceTabIdx >= 0 && aiIdx >= 0 && (
                                <div className="mt-1.5 flex items-center justify-between gap-2">
                                  <span className="font-mono text-[10px] text-ido-slate">
                                    [1] {q.citedDomain ?? item.domain}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setShotIdx(evidenceTabIdx);
                                      setEvidenceMode("ai");
                                      setActiveAiIdx(aiIdx);
                                    }}
                                    className="font-mono text-[10.5px] font-semibold text-ido-steel underline-offset-2 hover:text-ido-ink hover:underline"
                                  >
                                    Ver en visor
                                  </button>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Verified Growth Chart Ledger (keeps Left/Right columns balanced) */}
          {item.growthBars && item.growthBars.length > 0 && (
            <div className="rounded-xl border border-ido-ink/12 bg-ido-cream/65 p-4 sm:p-5 lg:col-span-12">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-ido-steel uppercase">
                  <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {item.growthTitle ?? "Impacto comercial verificado"}
                  </span>
                </div>
                {item.growthFootnote && (
                  <span className="font-mono text-[10.5px] text-ido-slate">
                    {item.growthFootnote}
                  </span>
                )}
              </div>

              <div
                className={`mt-4 grid gap-4 sm:grid-cols-2 ${
                  item.growthBars.length >= 4 ? "lg:grid-cols-4" : ""
                }`}
              >
                {item.growthBars.map((bar) => (
                  <div
                    key={bar.label}
                    className="space-y-1.5 rounded-lg border border-ido-ink/10 bg-white/80 p-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                      <span className="font-semibold text-ido-ink">
                        {bar.label}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-ido-terracota-text">
                        {bar.deltaLabel}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-20 shrink-0 font-mono text-[10.5px] text-ido-slate">
                          {bar.beforeLabel}
                        </span>
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-ido-ink/10">
                          <div
                            className="h-full rounded-full bg-ido-slate/55"
                            style={{ width: `${Math.max(bar.beforePct, 3)}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="w-20 shrink-0 font-mono text-[10.5px] font-semibold text-ido-ink">
                          {bar.afterLabel}
                        </span>
                        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-ido-ink/10">
                          <div
                            className="h-full rounded-full bg-ido-steel"
                            style={{ width: `${bar.afterPct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}

const CASE_TAB_LABELS: Record<EngineeringCase["id"], string> = {
  dossoles: "01 · Dos Soles (+332%)",
  impoacuatiq: "02 · ImpoAcuatiq (100/100)",
  "iga-sofia": "03 · Bot Sofía · IGA (9 → ~33)",
};

export function EngineeringCasesSection({
  id = "casos-ingenieria",
  caseIds,
  kicker = "03 — Casos reales · Web, SEO/GEO & Bots IA",
  heading = "Resultados reales en Google, motores de IA, e-commerce y bots de ventas",
  subtitle = "Implementaciones y optimizaciones reales en producción lideradas por Ing. Francisco Bondino con evidencia en Google Analytics 4, Search Console, búsquedas en IA y automatización comercial.",
  surface = "white",
  showSeoLink = false,
  layout = "stacked",
}: {
  id?: string;
  caseIds?: Array<EngineeringCase["id"]>;
  kicker?: string;
  heading?: string;
  subtitle?: string;
  surface?: "white" | "cream";
  showSeoLink?: boolean;
  layout?: "stacked" | "tabs";
}) {
  const visibleCases = caseIds?.length
    ? ENGINEERING_CASES.filter((c) => caseIds.includes(c.id))
    : ENGINEERING_CASES;

  const useTabs = layout === "tabs" && visibleCases.length > 1;
  const [selectedCaseId, setSelectedCaseId] = useState<EngineeringCase["id"]>(
    visibleCases[0]?.id ?? "dossoles"
  );
  const activeCase =
    visibleCases.find((c) => c.id === selectedCaseId) ?? visibleCases[0];

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`border-b border-ido-ink/12 py-12 sm:py-16 lg:py-18 ${
        surface === "cream" ? "bg-ido-cream" : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-text uppercase">
                {kicker}
              </div>
              <h2
                id={`${id}-heading`}
                className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ido-ink sm:text-4xl"
              >
                {heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ido-slate sm:text-lg">
                {subtitle}
              </p>
            </div>

            {showSeoLink && (
              <Link
                href="/servicios/seo-geo"
                className="inline-flex shrink-0 items-center gap-2 self-start text-sm font-semibold text-ido-ink transition-colors hover:text-ido-steel lg:self-end"
              >
                <span>Ver metodología SEO &amp; GEO</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </Reveal>

        {useTabs && activeCase ? (
          <div className="mt-7">
            <div
              role="tablist"
              aria-label="Seleccionar caso real verificado"
              className="no-scrollbar flex flex-nowrap gap-5 overflow-x-auto border-b border-ido-ink/15 sm:gap-8"
            >
              {visibleCases.map((c) => {
                const isSelected = c.id === activeCase.id;
                return (
                  <button
                    key={c.id}
                    id={`${id}-case-tab-${c.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`${id}-case-panel-${c.id}`}
                    onClick={() => setSelectedCaseId(c.id)}
                    className={`-mb-px shrink-0 border-b-2 py-3 font-mono text-xs tracking-wider whitespace-nowrap uppercase transition-colors ${
                      isSelected
                        ? "border-ido-terracota font-semibold text-ido-ink"
                        : "border-transparent text-ido-slate hover:text-ido-ink"
                    }`}
                  >
                    {CASE_TAB_LABELS[c.id] ?? c.brand}
                  </button>
                );
              })}
            </div>

            <div
              id={`${id}-case-panel-${activeCase.id}`}
              role="tabpanel"
              aria-labelledby={`${id}-case-tab-${activeCase.id}`}
              className="mt-6"
            >
              <CaseDossierCard key={activeCase.id} item={activeCase} index={0} />
            </div>
          </div>
        ) : (
          <div className="mt-8 space-y-8">
            {visibleCases.map((item, idx) => (
              <CaseDossierCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
