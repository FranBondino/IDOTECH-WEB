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
      className="border-b border-ido-ink/12 bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="mt-1 h-12 w-1 shrink-0 rounded-full bg-ido-terracota"
            />
            <div className="max-w-3xl">
              <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-text uppercase">
                Identidad de marca · IDO Tech
              </div>
              <h2
                id={`${id}-heading`}
                className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-ido-ink sm:text-4xl"
              >
                Misión, Visión y Valores
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ido-slate sm:text-base">
                Declaración oficial de propósito, horizonte y principios de
                trabajo de IDO Tech.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Misión & Visión */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.05} y={16}>
            <article className="flex h-full flex-col justify-between rounded-2xl border border-ido-ink/12 border-l-[3px] border-l-ido-terracota bg-ido-cream p-6 shadow-ido-xs sm:p-8">
              <div>
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
                  {COMPANY_IDENTITY.missionKicker}
                </div>
                <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-[-0.02em] text-ido-ink">
                  Misión
                </h3>
                <p className="mt-4 text-sm leading-[1.75] text-ido-ink/90 sm:text-[15px]">
                  {COMPANY_IDENTITY.mission}
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1} y={16}>
            <article className="flex h-full flex-col justify-between rounded-2xl border border-white/10 border-l-[3px] border-l-ido-terracota bg-ido-ink p-6 text-white shadow-ido-sm sm:p-8">
              <div>
                <div className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-claro uppercase">
                  {COMPANY_IDENTITY.visionKicker}
                </div>
                <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-[-0.02em] text-white">
                  Visión
                </h3>
                <p className="mt-4 text-sm leading-[1.75] text-ido-cream/92 sm:text-[15px]">
                  {COMPANY_IDENTITY.vision}
                </p>
              </div>
            </article>
          </Reveal>
        </div>

        {/* Valores */}
        <div className="mt-12">
          <Reveal>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-5 w-1 rounded-full bg-ido-terracota"
              />
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ido-ink sm:text-2xl">
                Valores
              </h3>
            </div>
          </Reveal>

          <StaggerGrid stagger={0.05} className="mt-5 grid gap-4 sm:grid-cols-2">
            {COMPANY_IDENTITY.values.map((val) => (
              <StaggerItem
                key={val.code}
                y={12}
                className={val.featured ? "sm:col-span-2" : undefined}
              >
                <div
                  className={`flex items-center gap-3.5 rounded-xl border border-t-2 px-5 py-4 shadow-ido-sm ${
                    val.featured
                      ? "border-ido-line-strong border-t-ido-steel bg-ido-mist/70"
                      : "border-ido-line border-t-ido-terracota bg-white"
                  }`}
                >
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-semibold ${
                      val.featured
                        ? "border-ido-steel/25 bg-white text-ido-steel"
                        : "border-ido-ink/12 bg-ido-cream text-ido-terracota-text"
                    }`}
                  >
                    {val.code}
                  </span>
                  <span className="text-sm font-semibold text-ido-ink sm:text-[15px]">
                    {val.title}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
