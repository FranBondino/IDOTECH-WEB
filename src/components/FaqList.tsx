"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/site-content";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function FaqList({
  items,
  kicker = "Preguntas frecuentes",
  heading = "Dudas habituales antes de empezar",
  surface = "cream",
  id = "faq",
}: {
  items: FaqItem[];
  kicker?: string;
  heading?: string;
  surface?: "white" | "cream";
  id?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduced = useReducedMotion();
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`border-b border-ido-ink/12 py-12 sm:py-16 lg:py-18 ${
        surface === "white" ? "bg-white" : "bg-ido-cream"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ido-terracota-text uppercase">
              {kicker}
            </div>
            <h2
              id={headingId}
              className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-3xl"
            >
              {heading}
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ido-slate">
              Si tu escenario tiene particularidades técnicas o comerciales, lo
              revisamos directo en una charla breve.
            </p>
            <Link
              href="/contacto"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ido-steel transition-colors hover:text-ido-ink"
            >
              <span>Hacer una consulta directa</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Reveal>

          <StaggerGrid
            stagger={0.05}
            className="divide-y divide-ido-ink/12 border-t border-b border-ido-ink/12 lg:col-span-8"
          >
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `${id}-panel-${idx}`;
              return (
                <StaggerItem key={item.question} y={14}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-4.5 text-left text-base font-medium text-ido-ink transition-colors hover:text-ido-steel sm:text-[17px]"
                  >
                    <span className="faq-question-text">{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-ido-steel transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <motion.div
                    id={panelId}
                    initial={false}
                    animate={{
                      height: isOpen ? "auto" : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    transition={{
                      duration: reduced ? 0 : 0.22,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    aria-hidden={!isOpen}
                    className="overflow-hidden"
                  >
                    <div className="pr-2 pb-4.5 text-sm leading-relaxed text-ido-slate sm:pr-8">
                      {item.answer}
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
