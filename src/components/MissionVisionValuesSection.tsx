"use client";

import React from "react";
import { COMPANY_IDENTITY } from "@/data/site-content";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function MissionVisionValuesSection({
  id = "identidad",
}: {
  id?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-b border-ido-ink/12 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-text uppercase">
              Identidad · IDO Tech
            </div>
            <h2
              id={`${id}-heading`}
              className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-ido-ink sm:text-4xl lg:text-[2.5rem]"
            >
              Misión, Visión y Valores
            </h2>
          </div>
        </Reveal>

        {/* Misión & Visión — 2 columnas abiertas con divisores finos */}
        <div className="mt-8 grid border-t border-ido-ink/15 lg:grid-cols-2 lg:divide-x lg:divide-ido-ink/12">
          <Reveal delay={0.05} y={16}>
            <article className="py-6 lg:py-7 lg:pr-12">
              <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                01 · {COMPANY_IDENTITY.missionKicker}
              </div>
              <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-[1.7rem]">
                Misión
              </h3>
              <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.78] text-ido-slate sm:text-base">
                {COMPANY_IDENTITY.mission}
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.1} y={16}>
            <article className="border-t border-ido-ink/12 py-6 lg:border-t-0 lg:py-7 lg:pl-12">
              <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-steel uppercase">
                02 · {COMPANY_IDENTITY.visionKicker}
              </div>
              <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-[1.7rem]">
                Visión
              </h3>
              <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.78] text-ido-slate sm:text-base">
                {COMPANY_IDENTITY.vision}
              </p>
            </article>
          </Reveal>
        </div>

        {/* Valores — Lista editorial en grilla de 12 columnas */}
        <div className="grid gap-8 border-t border-ido-ink/15 pt-8 sm:pt-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
              03 · Principios
            </div>
            <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-[1.7rem]">
              Valores
            </h3>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ido-slate">
              Cinco principios que sostienen cada diagnóstico, sistema y
              conversación.
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <StaggerGrid
              stagger={0.04}
              className="border-t border-b border-ido-ink/12"
            >
              <ol className="divide-y divide-ido-ink/12">
                {COMPANY_IDENTITY.values.map((val) => (
                  <StaggerItem key={val.code} y={10}>
                    <li className="flex items-baseline justify-between gap-4 py-4 sm:py-5">
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums ${
                            val.featured
                              ? "text-ido-steel"
                              : "text-ido-terracota-text"
                          }`}
                        >
                          {val.code}
                        </span>
                        <span
                          className={`font-display text-lg tracking-[-0.02em] sm:text-[1.25rem] ${
                            val.featured
                              ? "font-semibold text-ido-steel"
                              : "font-medium text-ido-ink"
                          }`}
                        >
                          {val.title}
                        </span>
                      </div>

                      {val.featured && (
                        <span className="hidden shrink-0 font-mono text-[10.5px] tracking-[0.14em] text-ido-steel/80 uppercase sm:inline">
                          Eje IDO Tech
                        </span>
                      )}
                    </li>
                  </StaggerItem>
                ))}
              </ol>
            </StaggerGrid>
          </div>
        </div>
      </div>
    </section>
  );
}
