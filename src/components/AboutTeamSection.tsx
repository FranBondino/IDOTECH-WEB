"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Camera, ExternalLink, MessageCircle } from "lucide-react";
import { TEAM_FOUNDERS } from "@/data/site-content";
import { Reveal, SpotlightSurface } from "./MotionPrimitives";

export function AboutTeamSection({
  showHeader = true,
  showDirectoryLink = false,
}: {
  showHeader?: boolean;
  showDirectoryLink?: boolean;
}) {
  return (
    <section
      id="equipo"
      className="border-b border-ido-line bg-ido-cream py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-ido-steel uppercase">
                  <span
                    className="h-1.5 w-1.5 bg-ido-steel"
                    aria-hidden="true"
                  />
                  <span>04 / Quiénes somos</span>
                </div>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-4xl">
                  Ingeniería de software y lingüística aplicada en el mismo equipo
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ido-slate sm:text-lg">
                  Desde Rosario, Santa Fe, Argentina hacia empresas de Argentina,
                  LATAM y cuentas en inglés ES/EN. Trato directo con los socios
                  fundadores, sin ejecutivos intermedios.
                </p>
              </div>
              {showDirectoryLink && (
                <Link
                  href="/nosotros"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-[3px] border border-ido-line-strong bg-white px-4 py-2.5 text-sm font-semibold text-ido-steel transition-colors hover:border-ido-steel hover:bg-ido-mist/60"
                >
                  <span>Conocer Quiénes somos</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </Reveal>
        )}

        {/* Por qué IDO Tech Manifesto — continuous hairline 2-col block */}
        <Reveal delay={0.06}>
          <div
            aria-label="Por qué IDO Tech"
            className={`${showHeader ? "mt-8" : ""} grid divide-y divide-ido-line border border-ido-line bg-white md:grid-cols-2 md:divide-x md:divide-y-0`}
          >
            <div className="p-6">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-terracota-text uppercase">
                <span
                  className="h-1.5 w-1.5 bg-ido-terracota"
                  aria-hidden="true"
                />
                <span>El problema típico</span>
              </div>
              <h3 className="mt-2.5 text-lg font-semibold tracking-[-0.015em] text-ido-ink">
                Sistemas fríos o comunicación sin soporte técnico
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ido-slate">
                Las agencias técnicas arman automatizaciones frías o SEO
                mecánico que no convierten, y las agencias de comunicación
                redactan bien pero no auditan código,{" "}
                <code className="font-mono text-xs text-ido-ink">JSON-LD</code>
                , píxeles ni APIs.
              </p>
            </div>

            <div className="bg-ido-mist/45 p-6">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-steel uppercase">
                <span
                  className="h-1.5 w-1.5 bg-ido-steel"
                  aria-hidden="true"
                />
                <span>Por qué IDO Tech</span>
              </div>
              <h3 className="mt-2.5 text-lg font-semibold tracking-[-0.015em] text-ido-ink">
                Trato directo y decisiones basadas en evidencia
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ido-ink/90">
                IDO Tech nace en <strong>Rosario, Santa Fe, Argentina</strong>{" "}
                uniendo ingeniería de software y lingüística aplicada en un
                mismo equipo, con interlocución directa con sus socios
                fundadores y diagnósticos verificables antes de invertir.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Founders 2-column grid with clean 1:1 placeholder frames */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {TEAM_FOUNDERS.map((founder, idx) => (
            <Reveal key={founder.name} delay={0.08 * (idx + 1)}>
              <SpotlightSurface
                variant="light"
                className="flex h-full flex-col gap-5 rounded-[3px] border border-ido-line bg-white p-6 sm:flex-row sm:items-start"
              >
                {/* 1:1 Portrait Placeholder Frame (zero img tag inside yet) */}
                <div
                  role="img"
                  aria-label={`Marco reservado 1:1 para retrato de ${founder.name}`}
                  className="photo-slot relative mx-auto flex aspect-square w-44 shrink-0 flex-col items-center justify-center rounded-[2px] border border-dashed border-ido-line-strong bg-ido-cream-alt/75 p-3 text-center sm:mx-0 sm:w-40"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-ido-steel"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-2 bottom-2 h-2.5 w-2.5 border-r border-b border-ido-terracota"
                  />
                  <Camera
                    className="h-5 w-5 text-ido-steel"
                    aria-hidden="true"
                  />
                  <span className="mt-2 font-mono text-[11px] font-semibold tracking-wide text-ido-ink">
                    {founder.photoLabel}
                  </span>
                  <small className="mt-0.5 text-[11px] text-ido-slate">
                    {founder.name}
                  </small>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.015em] text-ido-ink">
                      {founder.name}
                    </h3>
                    <div className="mt-1 text-xs leading-relaxed font-semibold text-ido-terracota-text sm:text-[13px]">
                      {founder.role}
                    </div>

                    <ul className="mt-3.5 space-y-2 text-[13px] leading-relaxed text-ido-slate">
                      {founder.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-ido-steel"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <a
                      href={founder.primaryLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[3px] border border-ido-line-strong bg-ido-cream px-3 py-1.5 text-xs font-semibold text-ido-ink transition-colors hover:border-ido-steel hover:bg-ido-mist"
                    >
                      <span>{founder.primaryLink.label}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={founder.whatsapp.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-[3px] border border-ido-line-strong bg-white px-3 py-1.5 text-xs font-semibold text-ido-steel transition-colors hover:border-ido-steel hover:bg-ido-mist"
                    >
                      <MessageCircle
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      <span>{founder.whatsapp.label}</span>
                    </a>
                  </div>
                </div>
              </SpotlightSurface>
            </Reveal>
          ))}
        </div>

        {/* 16:10 Workshop / Action Placeholder */}
        <Reveal delay={0.14}>
          <div className="mt-6 grid items-center gap-6 rounded-[3px] border border-ido-line bg-white p-5 md:grid-cols-12 sm:p-6">
            <div
              role="img"
              aria-label="Marco reservado 16:10 para fotografía de taller B2B, diagnóstico o team building"
              className="photo-slot photo-slot--wide relative flex aspect-[16/10] w-full flex-col items-center justify-center rounded-[2px] border border-dashed border-ido-line-strong bg-ido-cream-alt/75 p-4 text-center md:col-span-5"
            >
              <Camera className="h-5 w-5 text-ido-steel" aria-hidden="true" />
              <span className="mt-2 font-mono text-xs font-semibold text-ido-ink">
                MARCO RESERVADO · 16:10
              </span>
              <small className="mt-1 text-xs text-ido-slate">
                Taller In-Company B2B / Demo en vivo / Team Building
              </small>
            </div>

            <div className="space-y-2 md:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-terracota-text uppercase">
                <span
                  className="h-1.5 w-1.5 bg-ido-terracota"
                  aria-hidden="true"
                />
                <span>Evidencia real de trabajo</span>
              </div>
              <h3 className="text-xl font-semibold tracking-[-0.015em] text-ido-ink">
                Diagnósticos, desarrollo, Formación IT &amp; IA y Team Building
                en acción
              </h3>
              <p className="text-sm leading-relaxed text-ido-slate">
                Espacio reservado en proporción{" "}
                <code className="font-mono text-xs text-ido-ink">16:10</code>{" "}
                para sumar fotografías reales en auditorías en vivo, sesiones de
                Formación IT &amp; IA o entrenamientos ejecutivos de Inglés ESP
                y dinámicas psicosociales con equipos.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
