"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export interface PageBreadcrumb {
  label: string;
  href?: string;
}

export interface PageHeroAction {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
  dataService?: string;
}

export function PageHero({
  breadcrumbs,
  kicker,
  title,
  accentTitle,
  subtitle,
  actions = [],
  tone = "light",
}: {
  breadcrumbs: PageBreadcrumb[];
  kicker: string;
  title: string;
  accentTitle?: string;
  subtitle: string;
  actions?: PageHeroAction[];
  tone?: "light" | "dark";
}) {
  const isDark = tone === "dark";
  const reduced = useReducedMotion();

  return (
    <section
      className={`overflow-x-clip border-b py-12 sm:py-16 lg:py-20 ${
        isDark
          ? "border-white/12 bg-ido-ink bg-dot-grid-dark text-white"
          : "border-ido-line bg-ido-cream bg-dot-grid text-ido-ink"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.nav
          aria-label="Breadcrumb"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.02, ease: EDITORIAL_EASE }}
          className="mb-5"
        >
          <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li
                  key={`${crumb.label}-${idx}`}
                  className="inline-flex items-center gap-1.5"
                >
                  {idx > 0 && (
                    <ChevronRight
                      className={`h-3.5 w-3.5 ${
                        isDark ? "text-ido-bruma/60" : "text-ido-slate/70"
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className={`font-medium transition-colors ${
                        isDark
                          ? "text-ido-bruma hover:text-white"
                          : "text-ido-steel hover:text-ido-ink"
                      }`}
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? "page" : undefined}
                      className={
                        isDark
                          ? "font-semibold text-white/95"
                          : "font-semibold text-ido-slate"
                      }
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </motion.nav>

        <div className="max-w-3xl">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.07, ease: EDITORIAL_EASE }}
            className={`inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] uppercase ${
              isDark ? "text-ido-terracota-claro" : "text-ido-terracota-text"
            }`}
          >
            <span
              className="h-1.5 w-1.5 bg-ido-terracota"
              aria-hidden="true"
            />
            <span>{kicker}</span>
          </motion.div>

          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.54, delay: 0.13, ease: EDITORIAL_EASE }}
            className={`mt-4 text-3xl leading-[1.08] font-semibold tracking-[-0.028em] sm:text-5xl ${
              isDark ? "text-white" : "text-ido-ink"
            }`}
          >
            {title}
            {accentTitle && (
              <>
                {" "}
                <span className={isDark ? "text-ido-bruma" : "text-ido-steel"}>
                  {accentTitle}
                </span>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.2, ease: EDITORIAL_EASE }}
            className={`mt-4 text-base leading-relaxed sm:text-lg ${
              isDark ? "text-ido-bruma/90" : "text-ido-slate"
            }`}
          >
            {subtitle}
          </motion.p>

          {actions.length > 0 && (
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.46, delay: 0.26, ease: EDITORIAL_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              {actions.map((action) => {
                const isPrimary = action.variant !== "secondary";
                const cls = isDark
                  ? isPrimary
                    ? "bg-ido-bruma text-ido-ink hover:bg-white"
                    : "border border-white/25 bg-transparent text-white hover:bg-white/10"
                  : isPrimary
                    ? "bg-ido-steel text-white hover:bg-ido-steel-hover"
                    : "border border-ido-line-strong bg-white text-ido-ink hover:border-ido-steel";

                return (
                  <Link
                    key={`${action.href}-${action.label}`}
                    href={action.href}
                    data-service={action.dataService}
                    className={`inline-flex items-center gap-2 rounded-[3px] px-5 py-3 text-sm font-semibold transition-colors ${cls}`}
                  >
                    <span>{action.label}</span>
                    {isPrimary && (
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
