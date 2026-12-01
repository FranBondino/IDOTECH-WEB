"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BotMessageSquare,
  Check,
  Code2,
  Compass,
  Globe2,
  SearchCheck,
  Users,
} from "lucide-react";
import {
  ESP_CORPORATE_SERVICE,
  IMPACT_PILLARS,
  SERVICES_BENTO,
  type ServiceKey,
} from "@/data/site-content";
import {
  Reveal,
  ScrollRule,
  SpotlightSurface,
  StaggerGrid,
  StaggerItem,
} from "./MotionPrimitives";

const SERVICE_ICONS: Record<ServiceKey, React.ReactNode> = {
  diagnostico: <SearchCheck className="h-5 w-5" aria-hidden="true" />,
  "seo-geo": <Globe2 className="h-5 w-5" aria-hidden="true" />,
  automatizacion: <BotMessageSquare className="h-5 w-5" aria-hidden="true" />,
  "desarrollo-software": <Code2 className="h-5 w-5" aria-hidden="true" />,
  "ingles-esp-equipos": <Users className="h-5 w-5" aria-hidden="true" />,
  formacion: <Compass className="h-5 w-5" aria-hidden="true" />,
};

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
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-ido-terracota-text uppercase">
                  <span
                    className="h-1.5 w-1.5 bg-ido-terracota"
                    aria-hidden="true"
                  />
                  <span>02 / Servicios Orientados a Resultados</span>
                </div>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-4xl">
                  Más visibilidad, confiabilidad, clientes y rentabilidad
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ido-slate sm:text-lg">
                  Cada línea de trabajo resuelve un cuello de botella medible
                  para que te encuentren donde deciden tus clientes, confíen
                  antes del primer contacto y cada consulta aumente tus ventas y
                  rentabilidad.
                </p>
              </div>
              <Link
                href="/servicios"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-[3px] border border-ido-line-strong bg-white px-4 py-2.5 text-sm font-semibold text-ido-steel transition-colors hover:border-ido-steel hover:bg-ido-mist/60"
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

        {/* Architectural Bento Grid */}
        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          {SERVICES_BENTO.map((card, index) => {
            const isFeatured = Boolean(card.featured);
            return (
              <Reveal
                key={card.key}
                delay={0.08 * (index % 2)}
                y={34}
                className={card.colSpanClass}
              >
                <SpotlightSurface
                  variant={isFeatured ? "dark" : "light"}
                  className={`flex h-full flex-col justify-between rounded-[3px] border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-ido-sm ${
                    isFeatured
                      ? "border-ido-steel bg-ido-steel text-white"
                      : "border-ido-line bg-white text-ido-ink hover:border-ido-line-strong"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.1em] uppercase ${
                          isFeatured
                            ? "text-ido-bruma"
                            : card.warmBadge
                              ? "text-ido-terracota-text"
                              : "text-ido-steel"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 ${
                            isFeatured
                              ? "bg-ido-terracota"
                              : card.warmBadge
                                ? "bg-ido-terracota"
                                : "bg-ido-steel"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{card.badge}</span>
                      </span>

                      <span
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-[2px] border ${
                          isFeatured
                            ? "border-white/20 bg-white/10 text-ido-terracota-claro"
                            : "border-ido-line bg-ido-cream text-ido-steel"
                        }`}
                      >
                        {SERVICE_ICONS[card.key]}
                      </span>
                    </div>

                    <h3
                      className={`mt-4 text-xl font-semibold tracking-[-0.02em] sm:text-2xl ${
                        isFeatured ? "text-white" : "text-ido-ink"
                      }`}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isFeatured ? "text-ido-cream/90" : "text-ido-slate"
                      }`}
                    >
                      {card.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {card.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className={`flex items-start gap-2 text-[13px] leading-relaxed ${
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

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-[2px] border px-2 py-0.5 font-mono text-[11px] font-medium ${
                            isFeatured
                              ? "border-white/15 bg-black/20 text-ido-bruma"
                              : "border-ido-line bg-ido-cream text-ido-slate"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 space-y-4">
                    <div
                      className={`border-l-2 py-1 pl-3 text-xs leading-relaxed ${
                        isFeatured
                          ? "border-ido-terracota bg-black/15 pr-3 text-ido-cream"
                          : "border-ido-steel bg-ido-mist/55 pr-3 text-ido-ink"
                      }`}
                    >
                      {card.impact}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <Link
                        href={card.href}
                        className={`inline-flex items-center gap-2 rounded-[3px] px-4 py-2.5 text-sm font-semibold transition-colors ${
                          isFeatured
                            ? "bg-white text-ido-ink hover:bg-ido-mist"
                            : "bg-ido-steel text-white hover:bg-ido-steel-hover"
                        }`}
                      >
                        <span>{card.cta}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href={`/contacto?servicio=${card.key}`}
                        data-service={card.key}
                        className={`inline-flex items-center rounded-[3px] border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                          isFeatured
                            ? "border-white/25 text-white hover:bg-white/10"
                            : "border-ido-line-strong text-ido-steel hover:border-ido-steel hover:bg-ido-mist/60"
                        }`}
                      >
                        Consultar
                      </Link>
                    </div>
                  </div>
                </SpotlightSurface>
              </Reveal>
            );
          })}

          {/* Full-width Corporate ESP & Team Building Service Card */}
          <Reveal delay={0.16} className="lg:col-span-12">
            <SpotlightSurface
              variant="light"
              className="rounded-[3px] border border-ido-line-strong bg-white p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ido-line pb-5">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ido-terracota-text uppercase">
                    <span
                      className="h-1.5 w-1.5 bg-ido-terracota"
                      aria-hidden="true"
                    />
                    <span>{ESP_CORPORATE_SERVICE.badge}</span>
                  </div>
                  <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.02em] text-ido-ink">
                    {ESP_CORPORATE_SERVICE.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ido-slate sm:text-[15px]">
                    {ESP_CORPORATE_SERVICE.subtitle}
                  </p>
                </div>

                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-ido-line bg-ido-cream text-ido-steel">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-5 grid divide-y divide-ido-line border border-ido-line bg-ido-cream/55 md:grid-cols-2 md:divide-x md:divide-y-0">
                {ESP_CORPORATE_SERVICE.columns.map((col) => (
                  <div key={col.heading} className="p-4 sm:p-5">
                    <h4 className="text-base font-semibold text-ido-ink">
                      {col.heading}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-ido-slate">
                      {col.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex-1 border-l-2 border-ido-terracota bg-ido-warm-bg/65 py-2 pr-3 pl-3.5 text-xs leading-relaxed text-ido-ink sm:text-[13px]">
                  {ESP_CORPORATE_SERVICE.impact}
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    href={ESP_CORPORATE_SERVICE.href}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[3px] bg-ido-steel px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ido-steel-hover"
                  >
                    <span>{ESP_CORPORATE_SERVICE.cta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/contacto?servicio=${ESP_CORPORATE_SERVICE.key}`}
                    data-service={ESP_CORPORATE_SERVICE.key}
                    className="inline-flex shrink-0 items-center rounded-[3px] border border-ido-line-strong bg-white px-4 py-3 text-xs font-semibold text-ido-steel transition-colors hover:border-ido-steel hover:bg-ido-mist/60"
                  >
                    Consultar
                  </Link>
                </div>
              </div>
            </SpotlightSurface>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
