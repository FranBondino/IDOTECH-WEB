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
      className="overflow-x-clip border-b border-ido-ink/12 bg-ido-cream-alt/55 py-16 sm:py-24 lg:py-28"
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
                  <strong>IDO Tech (Ingeniería de Oportunidades)</strong> nace
                  en Rosario, Santa Fe, Argentina uniendo ingeniería de software
                  y lingüística aplicada en el mismo equipo, con trato directo
                  con los socios fundadores (sin ejecutivos de cuenta
                  intermedios) y decisiones basadas en evidencia verificable.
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
                Por qué IDO Tech · Ingeniería de Oportunidades
              </div>
              <p className="font-display text-xl leading-snug font-medium tracking-[-0.02em] text-ido-ink sm:text-2xl lg:col-span-8">
                IDO Tech (Ingeniería de Oportunidades) nace en Rosario, Santa
                Fe, Argentina uniendo ingeniería de software y lingüística
                aplicada en el mismo equipo, con trato directo con los socios
                fundadores (sin ejecutivos de cuenta intermedios) y decisiones
                basadas en evidencia verificable.
              </p>
            </div>
          </Reveal>
        )}

        {/* Sculptural Partner Dossier Columns with Matching Studio Portraits */}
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
              <article className="group flex h-full flex-col justify-between">
                <div>
                  {/* Matching Editorial Studio Portrait */}
                  <div className="mb-7 overflow-hidden rounded-xl border border-ido-ink/12 bg-[#DDDAD6]">
                    <div className="aspect-[4/3.8] w-full overflow-hidden sm:aspect-[5/4.4]">
                      <img
                        src={founder.photoSrc}
                        alt={founder.photoAlt}
                        width={1000}
                        height={1000}
                        loading="lazy"
                        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
                          founder.photoObjectPosition ?? "object-top"
                        }`}
                      />
                    </div>
                  </div>

                  <div className="font-mono text-[10.5px] font-semibold tracking-[0.15em] text-ido-terracota-text uppercase">
                    {PARTNER_INDICES[idx] ?? `0${idx + 1} · SOCIO FUNDADOR`}
                  </div>

                  <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-3xl">
                    {founder.name}
                  </h3>

                  <div className="mt-1.5 text-sm font-medium text-ido-steel">
                    {founder.role}
                  </div>

                  <p className="mt-5 border-t border-ido-ink/10 pt-5 text-sm leading-[1.7] text-ido-slate">
                    {founder.executiveBio}
                  </p>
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

        {/* Editorial Field Proof Strip — Founders in Real Practice */}
        <Reveal delay={0.12}>
          <div className="mt-16 border-t border-ido-ink/12 pt-10">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-steel uppercase">
                Práctica en vivo · Ingeniería &amp; Dirección Comunicacional
              </span>
              <span className="font-mono text-[11px] text-ido-slate">
                Rosario, Santa Fe · Presencial y Remoto
              </span>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {TEAM_FOUNDERS.map((founder, idx) => (
                <figure key={founder.actionPhotoSrc} className="space-y-2.5">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-ido-ink/12 bg-[#DDDAD6]">
                    <img
                      src={founder.actionPhotoSrc}
                      alt={founder.actionPhotoAlt}
                      width={1200}
                      height={900}
                      loading="lazy"
                      className={`h-full w-full object-cover ${
                        idx === 0 ? "object-top" : "object-[50%_22%]"
                      }`}
                    />
                  </div>
                  <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[11px] text-ido-slate">
                    <span className="font-medium text-ido-ink">
                      {founder.name}
                    </span>
                    <span>{founder.actionCaption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
