"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  ESP_CORPORATE_SERVICE,
  IMPACT_PILLARS,
  SERVICES_BENTO,
} from "@/data/site-content";
import {
  Reveal,
  ScrollRule,
  StaggerGrid,
  StaggerItem,
} from "./MotionPrimitives";

export function ServicesBentoSection({
  showHeader = true,
}: {
  showHeader?: boolean;
}) {
  return (
    <section
      id="servicios"
      className="overflow-x-clip border-b border-ido-line bg-ido-cream py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-3xl">
                <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-text uppercase">
                  02 — Servicios orientados a resultados
                </div>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-4xl">
                  Más visibilidad, confiabilidad, clientes y rentabilidad
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ido-slate sm:text-lg">
                  Cada línea resuelve un cuello de botella medible para que te
                  encuentren donde deciden tus clientes y cada consulta sume
                  ventas reales.
                </p>
              </div>
              <Link
                href="/servicios"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ido-ink transition-colors hover:text-ido-steel"
              >
                <span>Ver mapa completo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        )}

        {/* Hairline 4 Impact Pillars */}
        <StaggerGrid
          stagger={0.08}
          delay={0.05}
          aria-label="Impacto comercial de nuestros servicios"
          className={`${showHeader ? "mt-8" : ""} grid gap-px border border-ido-line bg-ido-line sm:grid-cols-2 lg:grid-cols-4`}
        >
          {IMPACT_PILLARS.map((pillar, i) => (
            <StaggerItem key={pillar.title} y={22} className="bg-white p-5">
              <div className="flex items-center gap-2 font-mono text-[11px] font-medium text-ido-terracota-text">
                <span>0{i + 1}</span>
                <span className="h-px flex-1 bg-ido-line" />
              </div>
              <strong className="mt-2.5 block text-[15px] font-semibold text-ido-ink">
                {pillar.title}
              </strong>
              <p className="mt-1 text-xs leading-relaxed text-ido-slate sm:text-[13px]">
                {pillar.body}
              </p>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <ScrollRule className="mt-6" />

        {/* Architectural Editorial Grid */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {SERVICES_BENTO.map((card, index) => {
            const isFeatured = Boolean(card.featured);
            return (
              <Reveal
                key={card.key}
                delay={0.06 * (index % 2)}
                y={28}
                className={card.colSpanClass}
              >
                <article
                  className={`flex h-full flex-col justify-between rounded-2xl border p-6 shadow-ido-sm transition-colors sm:p-7 ${
                    isFeatured
                      ? "border-ido-steel bg-ido-steel text-white"
                      : "border-ido-ink/12 bg-white text-ido-ink hover:border-ido-steel/40"
                  }`}
                >
                  <div>
                    <div
                      className={`font-mono text-[11px] font-semibold tracking-[0.14em] uppercase ${
                        isFeatured
                          ? "text-ido-terracota-claro"
                          : card.warmBadge
                            ? "text-ido-terracota-text"
                            : "text-ido-steel"
                      }`}
                    >
                      {card.badge}
                    </div>

                    <h3
                      className={`mt-3 text-xl font-semibold tracking-[-0.02em] sm:text-2xl ${
                        isFeatured ? "text-white" : "text-ido-ink"
                      }`}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isFeatured ? "text-ido-cream/90" : "text-ido-slate"
                      }`}
                    >
                      {card.summary}
                    </p>

                    <ul
                      className={`mt-5 space-y-2 border-t pt-4 ${
                        isFeatured ? "border-white/15" : "border-ido-ink/10"
                      }`}
                    >
                      {card.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className={`flex items-start gap-2 text-[13.5px] leading-relaxed ${
                            isFeatured ? "text-white/95" : "text-ido-ink/90"
                          }`}
                        >
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isFeatured
                                ? "text-ido-terracota-claro"
                                : "text-ido-steel"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 space-y-4">
                    <p
                      className={`border-t pt-3.5 text-xs leading-relaxed sm:text-[13px] ${
                        isFeatured
                          ? "border-white/15 text-ido-bruma"
                          : "border-ido-ink/10 text-ido-slate"
                      }`}
                    >
                      <strong
                        className={
                          isFeatured
                            ? "text-ido-terracota-claro"
                            : "text-ido-ink"
                        }
                      >
                        Impacto:{" "}
                      </strong>
                      {card.impact}
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                      <Link
                        href={card.href}
                        className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                          isFeatured
                            ? "bg-[#F7F5F0] text-ido-ink hover:bg-white"
                            : "bg-ido-ink text-ido-cream hover:bg-ido-steel"
                        }`}
                      >
                        <span>{card.cta}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href={`/contacto?servicio=${card.key}`}
                        data-service={card.key}
                        className={`font-mono text-[11px] font-semibold tracking-wider uppercase underline-offset-4 hover:underline ${
                          isFeatured
                            ? "text-ido-bruma hover:text-white"
                            : "text-ido-terracota-text"
                        }`}
                      >
                        Consultar
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}

          {/* Full-width Corporate ESP & Team Building Service Card */}
          <Reveal delay={0.14} className="lg:col-span-12">
            <article className="rounded-2xl border border-ido-ink/12 bg-white p-6 shadow-ido-sm sm:p-7">
              <div className="max-w-3xl">
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                  {ESP_CORPORATE_SERVICE.badge}
                </div>
                <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.02em] text-ido-ink">
                  {ESP_CORPORATE_SERVICE.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ido-slate sm:text-[15px]">
                  {ESP_CORPORATE_SERVICE.subtitle}
                </p>
              </div>

              <div className="mt-6 grid divide-y divide-ido-ink/12 border-t border-b border-ido-ink/12 md:grid-cols-2 md:divide-x md:divide-y-0">
                {ESP_CORPORATE_SERVICE.columns.map((col, idx) => (
                  <div
                    key={col.heading}
                    className={`py-5 ${
                      idx === 0 ? "md:pr-6" : "md:pl-6"
                    }`}
                  >
                    <h4 className="text-base font-semibold text-ido-ink">
                      {col.heading}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-ido-slate">
                      {col.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <p className="flex-1 text-xs leading-relaxed text-ido-slate sm:text-[13px]">
                  <strong className="text-ido-ink">Impacto: </strong>
                  {ESP_CORPORATE_SERVICE.impact}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href={ESP_CORPORATE_SERVICE.href}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-ido-ink px-5 py-2.5 text-sm font-semibold text-ido-cream transition-colors hover:bg-ido-steel"
                  >
                    <span>{ESP_CORPORATE_SERVICE.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/contacto?servicio=${ESP_CORPORATE_SERVICE.key}`}
                    data-service={ESP_CORPORATE_SERVICE.key}
                    className="font-mono text-[11px] font-semibold tracking-wider text-ido-terracota-text uppercase underline-offset-4 hover:underline"
                  >
                    Consultar
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
