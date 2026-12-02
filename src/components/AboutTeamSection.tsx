"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, MessageCircle } from "lucide-react";
import { TEAM_FOUNDERS } from "@/data/site-content";
import { Reveal } from "./MotionPrimitives";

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
      className="overflow-x-clip border-b border-ido-line/80 bg-ido-cream py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-3xl">
                <div className="text-xs font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                  Por qué IDO · Ingeniería de Oportunidades
                </div>
                <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-4xl">
                  Ingeniería de software y lingüística aplicada en el mismo
                  equipo
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ido-slate sm:text-lg">
                  <strong>IDO Tech</strong> significa{" "}
                  <strong>Ingeniería de Oportunidades</strong>: en lugar de
                  tirar tu plataforma actual, detectamos con evidencia dónde se
                  pierden consultas en buscadores, IA y WhatsApp para
                  convertirlas en ventas medibles, con trato directo con sus
                  socios fundadores desde Rosario, Santa Fe.
                </p>
              </div>
              {showDirectoryLink && (
                <Link
                  href="/nosotros"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-ido-line-strong bg-white px-4 py-2.5 text-sm font-semibold text-ido-steel shadow-ido-sm transition-colors hover:border-ido-steel"
                >
                  <span>Conocer Quiénes somos</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </Reveal>
        )}

        {/* Manifesto Comparison — Clean Soft Split */}
        <div
          aria-label="Diferencial de Ingeniería de Oportunidades"
          className={`${showHeader ? "mt-10" : ""} grid gap-6 md:grid-cols-2`}
        >
          <Reveal
            direction="left"
            delay={0.06}
            className="rounded-xl border border-ido-line/80 bg-white p-6 shadow-ido-sm sm:p-7"
          >
            <div className="text-xs font-semibold tracking-[0.12em] text-ido-terracota-text uppercase">
              El problema habitual
            </div>
            <h3 className="mt-2 text-lg font-semibold text-ido-ink">
              Sistemas fríos o comunicación sin respaldo técnico
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ido-slate">
              Las agencias técnicas arman automatizaciones frías o SEO mecánico
              que no convierten, y las agencias de comunicación redactan bien
              pero no auditan código, datos estructurados{" "}
              <code className="font-mono text-xs text-ido-ink">JSON-LD</code>,
              píxeles ni APIs.
            </p>
          </Reveal>

          <Reveal
            direction="right"
            delay={0.08}
            className="rounded-xl border border-ido-steel/20 bg-ido-mist/55 p-6 shadow-ido-sm sm:p-7"
          >
            <div className="text-xs font-semibold tracking-[0.12em] text-ido-steel uppercase">
              Enfoque IDO Tech
            </div>
            <h3 className="mt-2 text-lg font-semibold text-ido-ink">
              Diagnóstico verificable y dirección compartida
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ido-ink/90">
              Auditamos primero para proteger tu rentabilidad, optimizamos
              respetando tus sistemas vigentes y calibramos cada mensaje bajo la
              conducción directa de sus fundadores para Argentina, LATAM y
              cuentas ES/EN.
            </p>
          </Reveal>
        </div>

        {/* Founders Executive Cards */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {TEAM_FOUNDERS.map((founder, idx) => (
            <Reveal key={founder.name} delay={0.1 * idx} y={24}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-ido-line/85 bg-white p-6 shadow-ido-sm sm:p-7">
                <div>
                  <div className="flex items-start gap-4">
                    <div
                      aria-hidden="true"
                      className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-semibold tracking-wider ${
                        idx === 0
                          ? "bg-ido-steel text-white"
                          : "bg-ido-ink text-ido-terracota-claro"
                      }`}
                    >
                      {founder.initials}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold tracking-[-0.015em] text-ido-ink">
                        {founder.name}
                      </h3>
                      <div className="mt-1 text-xs leading-relaxed font-semibold text-ido-terracota-text sm:text-[13px]">
                        {founder.role}
                      </div>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-[13.5px] leading-relaxed text-ido-slate">
                    {founder.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ido-steel/70"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-ido-line/80 pt-5">
                  <a
                    href={founder.primaryLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-ido-line-strong bg-ido-cream/70 px-3.5 py-2 text-xs font-semibold text-ido-ink transition-colors hover:border-ido-steel hover:bg-ido-mist"
                  >
                    <span>{founder.primaryLink.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={founder.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-ido-line-strong bg-white px-3.5 py-2 text-xs font-semibold text-ido-steel transition-colors hover:border-ido-steel hover:bg-ido-mist"
                  >
                    <MessageCircle
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    <span>{founder.whatsapp.label}</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
