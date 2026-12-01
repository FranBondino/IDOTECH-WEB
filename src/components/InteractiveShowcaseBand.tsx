"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { ARCHITECTURE_EDGES, ARCHITECTURE_NODES } from "@/data/site-content";
import { Reveal, SpotlightSurface } from "./MotionPrimitives";
import { WhatsappCalibrationLab } from "./WhatsappCalibrationLab";

export function InteractiveShowcaseBand() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("wa-whisper");
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  const activeNode =
    ARCHITECTURE_NODES.find((n) => n.id === selectedNodeId) ??
    ARCHITECTURE_NODES[0];
  const flowRunning = !paused && !reduced;

  return (
    <section
      id="demos"
      className="relative overflow-x-clip bg-ido-ink bg-dot-grid-dark py-16 text-white sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-ido-terracota-claro uppercase">
              <span
                className="h-1.5 w-1.5 bg-ido-terracota"
                aria-hidden="true"
              />
              <span>01 / Demos Interactivas en Vivo</span>
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl">
              No prometemos magia: mirá cómo se conectan técnica y lenguaje
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ido-bruma/90">
              Explorá cada nodo de nuestra arquitectura y compará cómo responde
              un bot estándar frente a la calibración sociolingüística de IDO
              Tech en casos B2B reales.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left: Interactive Live Architecture */}
          <Reveal direction="left" delay={0.08} className="lg:col-span-6">
            <SpotlightSurface className="flex h-full flex-col justify-between rounded-[4px] border border-white/15 bg-[#12313D]/65 p-5 shadow-ido-md">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-ido-bruma uppercase">
                      Mapa vivo de ecosistema
                    </span>
                    <h3 className="mt-0.5 text-lg font-semibold tracking-[-0.015em] text-white">
                      Tocá un nodo para inspeccionarlo
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-pressed={paused}
                    className="inline-flex items-center gap-1.5 rounded-[3px] border border-white/20 bg-black/25 px-3 py-1.5 font-mono text-xs font-medium text-ido-bruma transition-colors hover:border-white/40 hover:text-white"
                  >
                    {paused ? (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reanudar flujo</span>
                      </>
                    ) : (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pausar flujo</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4 overflow-hidden rounded-[3px] border border-white/12 bg-[#081920] p-2">
                  <svg
                    viewBox="0 0 680 340"
                    className="h-auto w-full"
                    role="group"
                    aria-label="Diagrama interactivo de arquitectura SEO/GEO, WhatsApp Whisper, Google y CRM"
                  >
                    {ARCHITECTURE_EDGES.map(([fromId, toId, tone], idx) => {
                      const a = ARCHITECTURE_NODES.find((n) => n.id === fromId);
                      const b = ARCHITECTURE_NODES.find((n) => n.id === toId);
                      if (!a || !b) return null;
                      const strokeColor =
                        tone === "terracota" ? "#E06D53" : "#BFD4D2";
                      const pathD = `M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${
                        (a.y + b.y) / 2 - (idx % 2 === 0 ? 18 : -18)
                      } ${b.x} ${b.y}`;
                      return (
                        <g key={`${fromId}-${toId}`}>
                          <path
                            d={pathD}
                            fill="none"
                            stroke={strokeColor}
                            strokeOpacity={0.28}
                            strokeWidth="2.5"
                          />
                          <motion.path
                            d={pathD}
                            fill="none"
                            stroke={strokeColor}
                            strokeWidth="2.5"
                            strokeDasharray="7 9"
                            animate={
                              flowRunning
                                ? { strokeDashoffset: [0, -32] }
                                : undefined
                            }
                            transition={{
                              repeat: Infinity,
                              duration: 1.5,
                              ease: "linear",
                            }}
                          />
                        </g>
                      );
                    })}

                    {ARCHITECTURE_NODES.map((node) => {
                      const selected = node.id === selectedNodeId;
                      const fill =
                        node.tone === "terracota"
                          ? "#E06D53"
                          : node.tone === "bruma"
                            ? "#BFD4D2"
                            : node.tone === "steel"
                              ? "#1B4353"
                              : "#0D2630";
                      const textFill =
                        node.tone === "terracota" || node.tone === "bruma"
                          ? "#0D2630"
                          : "#FFFFFF";
                      return (
                        <g
                          key={node.id}
                          onClick={() => setSelectedNodeId(node.id)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setSelectedNodeId(node.id);
                            }
                          }}
                          tabIndex={0}
                          role="button"
                          aria-pressed={selected}
                          aria-label={`${node.label}: ${node.sub}`}
                          className="cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAD3C8]"
                        >
                          {selected && (
                            <rect
                              x={node.x - 79}
                              y={node.y - 35}
                              width="158"
                              height="70"
                              rx="5"
                              fill="none"
                              stroke="#FAD3C8"
                              strokeWidth="2"
                            />
                          )}
                          <rect
                            x={node.x - 73}
                            y={node.y - 29}
                            width="146"
                            height="58"
                            rx="3"
                            fill={fill}
                            stroke="rgba(255,255,255,0.28)"
                            strokeWidth="1.5"
                          />
                          <text
                            x={node.x}
                            y={node.y - 4}
                            textAnchor="middle"
                            fontSize="13"
                            fontWeight="700"
                            fill={textFill}
                            style={{ fontFamily: "var(--font-sans)" }}
                          >
                            {node.label}
                          </text>
                          <text
                            x={node.x}
                            y={node.y + 15}
                            textAnchor="middle"
                            fontSize="10.5"
                            fontWeight="500"
                            fill={textFill}
                            fillOpacity={0.85}
                            style={{ fontFamily: "var(--font-mono)" }}
                          >
                            {node.sub}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Active node details */}
              <div aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeNode.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="mt-4 rounded-[3px] border border-ido-bruma/25 bg-black/30 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <strong className="text-sm font-semibold text-white">
                        {activeNode.detailTitle}
                      </strong>
                      <span className="rounded-[2px] border border-ido-terracota/40 bg-ido-terracota/15 px-2 py-0.5 font-mono text-[11px] font-medium text-ido-terracota-claro">
                        {activeNode.metric}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ido-cream/85 sm:text-[13px]">
                      {activeNode.detailBody}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </SpotlightSurface>
          </Reveal>

          {/* Right: Sociolinguistic Calibration Simulator */}
          <Reveal direction="right" delay={0.16} className="lg:col-span-6">
            <WhatsappCalibrationLab />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
