"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { InstagramMark } from "./InstagramMark";
import { COMPANY_IDENTITY, TEAM_FOUNDERS } from "@/data/site-content";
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
      className={`overflow-x-clip border-b border-ido-ink/12 bg-ido-cream-alt/55 ${
        showHeader ? "py-16 sm:py-24 lg:py-28" : "py-12 sm:py-16 lg:py-20"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader ? (
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-3xl">
                <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-text uppercase">
                  06 — Quiénes somos · Socios Fundadores
                </div>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ido-ink sm:text-4xl lg:text-[2.65rem]">
                  Trato directo con los socios fundadores
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ido-slate sm:text-lg">
                  Unimos ingeniería de software y lingüística aplicada en
                  Rosario, con trato directo con los socios fundadores y
                  decisiones basadas en evidencia.
                </p>
              </div>
              {showDirectoryLink && (
                <Link
                  href="/nosotros"
                  className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ido-ink transition-colors hover:text-ido-steel"
                >
                  <span>Conocer al equipo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </Reveal>
        ) : (
          <Reveal>
            <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-text uppercase">
                  Por qué IDO Tech
                </div>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-[1.65rem]">
                  Ingeniería de Oportunidades
                </h2>
                <p className="mt-2 font-mono text-xs text-ido-slate">
                  Rosario, Santa Fe · Argentina &amp; LATAM
                </p>
              </div>
              <p className="text-base leading-relaxed text-ido-slate sm:text-lg lg:col-span-8 lg:pt-1">
                <strong className="font-semibold text-ido-ink">
                  IDO Tech (Ingeniería de Oportunidades)
                </strong>{" "}
                nace en Rosario, Santa Fe, Argentina uniendo ingeniería de
                software y lingüística aplicada en el mismo equipo, con trato
                directo con los socios fundadores —sin ejecutivos de cuenta
                intermedios— y decisiones basadas en evidencia verificable.
              </p>
            </div>
          </Reveal>
        )}

        {/* Sculptural Partner Dossier Columns with Matching Studio Portraits */}
        <div
          className={`${showHeader ? "mt-14 pt-12" : "mt-10 pt-10"} grid border-t border-ido-ink/15 lg:grid-cols-2 lg:divide-x lg:divide-ido-ink/12`}
        >
          {TEAM_FOUNDERS.map((founder, idx) => (
            <Reveal
              key={founder.name}
              delay={0.08 * idx}
              y={20}
              className={
                idx === 0
                  ? "pb-12 lg:pr-10 lg:pb-0 xl:pr-12"
                  : "border-t border-ido-ink/12 pt-12 lg:border-t-0 lg:pt-0 lg:pl-10 xl:pl-12"
              }
            >
              <article className="group flex h-full flex-col justify-between">
                <div>
                  {/* Matching Editorial Studio Portrait */}
                  <div className="mb-7 overflow-hidden rounded-xl border border-ido-ink/12 bg-[#DDDAD6]">
                    <div className="aspect-[5/4.4] w-full overflow-hidden">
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
                    {showDirectoryLink ? founder.shortRole : founder.role}
                  </div>

                  {showDirectoryLink ? (
                    <ul className="mt-5 space-y-2 border-t border-ido-ink/10 pt-5 text-sm leading-relaxed text-ido-slate">
                      {founder.homeHighlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-ido-terracota"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-5 border-t border-ido-ink/10 pt-5 text-sm leading-[1.7] text-ido-slate">
                      {founder.executiveBio}
                    </p>
                  )}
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
                  {founder.secondaryLink && (
                    <a
                      href={founder.secondaryLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-ido-ink underline decoration-ido-ink/25 underline-offset-4 transition-colors hover:text-ido-steel hover:decoration-ido-steel"
                    >
                      <InstagramMark className="h-3.5 w-3.5 text-ido-terracota-text" />
                      <span>{founder.secondaryLink.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    href="/contacto"
                    className="inline-flex items-center gap-1.5 text-ido-steel underline decoration-ido-steel/25 underline-offset-4 transition-colors hover:text-ido-ink hover:decoration-ido-ink"
                  >
                    <MessageCircle
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                    <span>Coordinar consulta</span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {showDirectoryLink && (
          <Reveal delay={0.1}>
            <div className="mt-12 border-t border-ido-ink/12 pt-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                  Valores · Identidad IDO Tech
                </div>
                <Link
                  href="/nosotros#identidad"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ido-steel transition-colors hover:text-ido-ink sm:text-sm"
                >
                  <span>Leer nuestra Misión y Visión</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {COMPANY_IDENTITY.values.map((val) => (
                  <div
                    key={val.code}
                    className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 ${
                      val.featured
                        ? "border-ido-steel/35 bg-ido-mist/75 sm:col-span-2 lg:col-span-1"
                        : "border-ido-ink/12 bg-white"
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        val.featured
                          ? "text-ido-steel"
                          : "text-ido-terracota-text"
                      }`}
                    >
                      {val.code}
                    </span>
                    <span className="text-xs font-semibold leading-snug text-ido-ink">
                      {val.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
