"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { TEAM_FOUNDERS } from "@/data/site-content";
import { Reveal } from "./MotionPrimitives";

const PARTNER_INDICES = [
  "01 · DIRECCIÓN TÉCNICA, IA & FORMACIÓN",
  "02 · DIRECCIÓN LINGÜÍSTICA, COMUNICACIÓN & EQUIPOS",
];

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
      className="overflow-x-clip border-b border-ido-ink/12 bg-ido-cream-alt/55 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader ? (
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-3xl">
                <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-text uppercase">
                  05 — Dirección · Socios Fundadores
                </div>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ido-ink sm:text-4xl lg:text-[2.65rem]">
                  Ingeniería y lingüística bajo conducción directa
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ido-slate sm:text-lg">
                  <strong>IDO Tech (Ingeniería de Oportunidades)</strong> opera
                  con trato directo con sus dos socios fundadores desde Rosario,
                  Santa Fe hacia Argentina, LATAM y cuentas ES/EN.
                </p>
              </div>
              {showDirectoryLink && (
                <Link
                  href="/nosotros"
                  className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ido-ink transition-colors hover:text-ido-steel"
                >
                  <span>Conocer la firma</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </Reveal>
        ) : (
          <Reveal>
            <div className="grid gap-6 border-b border-ido-ink/12 pb-10 lg:grid-cols-12">
              <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-text uppercase lg:col-span-4">
                Tesis · Ingeniería de Oportunidades
              </div>
              <p className="font-display text-xl leading-snug font-medium tracking-[-0.02em] text-ido-ink sm:text-2xl lg:col-span-8">
                IDO Tech (Ingeniería de Oportunidades) une ingeniería de
                software y lingüística aplicada en el mismo equipo directivo:
                auditamos con evidencia antes de presupuestar, respetamos tu
                plataforma vigente y calibramos cada interacción comercial.
              </p>
            </div>
          </Reveal>
        )}

        {/* Sculptural Partner Dossier Columns */}
        <div
          className={`${showHeader ? "mt-14" : "mt-12"} grid gap-12 border-t border-ido-ink/15 pt-12 lg:grid-cols-2 lg:gap-16`}
        >
          {TEAM_FOUNDERS.map((founder, idx) => (
            <Reveal
              key={founder.name}
              delay={0.08 * idx}
              y={20}
              className={
                idx === 1 ? "lg:border-l lg:border-ido-ink/12 lg:pl-12" : ""
              }
            >
              <article className="flex h-full flex-col justify-between">
                <div>
                  <div className="font-mono text-[10.5px] font-semibold tracking-[0.15em] text-ido-terracota-text uppercase">
                    {PARTNER_INDICES[idx] ?? `0${idx + 1} · SOCIO FUNDADOR`}
                  </div>

                  <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-3xl">
                    {founder.name}
                  </h3>

                  <div className="mt-1.5 text-sm font-medium text-ido-steel">
                    {founder.role}
                  </div>

                  <ul className="mt-6 divide-y divide-ido-ink/10 border-t border-b border-ido-ink/10 text-sm leading-relaxed text-ido-slate">
                    {founder.bullets.map((bullet) => (
                      <li key={bullet} className="py-3">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-6 text-xs font-semibold">
                  <a
                    href={founder.primaryLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ido-ink underline decoration-ido-ink/25 underline-offset-4 transition-colors hover:text-ido-steel hover:decoration-ido-steel"
                  >
                    <span>{founder.primaryLink.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={founder.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ido-steel underline decoration-ido-steel/25 underline-offset-4 transition-colors hover:text-ido-ink hover:decoration-ido-ink"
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
