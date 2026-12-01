"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/site-content";
import { Reveal, StaggerGrid, StaggerItem } from "./MotionPrimitives";

export function FaqList({
  items,
  kicker = "Preguntas Frecuentes",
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
      className={`border-b border-ido-line py-16 sm:py-20 ${
        surface === "cream" ? "bg-ido-cream" : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-ido-steel uppercase">
              <span className="h-1.5 w-1.5 bg-ido-steel" aria-hidden="true" />
              <span>{kicker}</span>
            </div>
            <h2
              id={headingId}
              className="mt-3 text-3xl font-semibold tracking-[-0.02em] text-ido-ink sm:text-4xl"
            >
              {heading}
            </h2>
          </div>
        </Reveal>

        <StaggerGrid
          stagger={0.06}
          className="mt-10 divide-y divide-ido-line border border-ido-line bg-white"
        >
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `${id}-panel-${idx}`;
            return (
              <StaggerItem
                key={item.question}
                y={18}
                className={isOpen ? "bg-ido-cream/55" : "bg-white"}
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
