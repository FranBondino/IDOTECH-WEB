"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/site-content";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function FaqList({
  items,
  kicker = "Preguntas frecuentes",
  heading = "Alcances y criterio de trabajo",
  surface = "white",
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
      className={`border-b border-ido-line/80 py-18 sm:py-22 ${
        surface === "cream" ? "bg-ido-cream" : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <div className="text-xs font-semibold tracking-[0.14em] text-ido-steel uppercase">
              {kicker}
            </div>
            <h2
              id={headingId}
              className="mt-2.5 text-3xl font-semibold tracking-[-0.02em] text-ido-ink sm:text-4xl"
            >
              {heading}
            </h2>
          </div>
        </Reveal>

        <StaggerGrid stagger={0.06} className="mt-10 space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `${id}-panel-${idx}`;
            return (
              <StaggerItem
                key={item.question}
                y={16}
                className={`overflow-hidden rounded-xl border transition-colors ${
                  isOpen
                    ? "border-ido-steel/30 bg-ido-cream/55 shadow-ido-sm"
                    : "border-ido-line/90 bg-white"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ido-ink transition-colors hover:bg-ido-cream/40 sm:text-base"
                >
                  <span className="faq-question-text">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-ido-steel transition-transform duration-200 ${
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
                  <div className="border-t border-ido-line/80 px-5 pt-3.5 pb-4 text-sm leading-relaxed text-ido-slate">
                    {item.answer}
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
