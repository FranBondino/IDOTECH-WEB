"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const NAV_ITEMS = [
  { id: "inicio", label: "Inicio", href: "/" },
  { id: "servicios", label: "Servicios", href: "/servicios" },
  { id: "formacion", label: "Formación IT & IA", href: "/formacion-it-ia" },
  { id: "nosotros", label: "Quiénes somos", href: "/nosotros" },
  { id: "contacto", label: "Contacto", href: "/contacto" },
];

function isPathActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-50 border-b border-ido-line bg-ido-cream/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded-[2px] focus-visible:outline-2"
          aria-label="IDO Tech · Ir al inicio"
        >
          <BrandLogo variant="light" height={34} />
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isPathActive(pathname, item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "font-semibold text-ido-ink"
                    : "text-ido-slate hover:text-ido-ink"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute right-3.5 bottom-0 left-3.5 h-[2px] bg-ido-terracota"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/contacto?servicio=diagnostico"
            className="hidden items-center gap-2 rounded-[3px] bg-ido-steel px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-ido-steel-hover sm:inline-flex"
          >
            <span>Pedir diagnóstico</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-ido-line-strong bg-white text-ido-ink lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left bg-ido-steel"
        aria-hidden="true"
      />

      {/* Mobile navigation panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-ido-line bg-white lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_ITEMS.map((item) => {
                const isActive = isPathActive(pathname, item.href);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`border-l-2 px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? "border-ido-terracota bg-ido-mist/60 font-semibold text-ido-ink"
                        : "border-transparent text-ido-ink hover:bg-ido-cream"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/contacto?servicio=diagnostico"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-[3px] bg-ido-steel px-4 py-3 text-sm font-semibold text-white"
              >
                <span>Solicitar diagnóstico (3–5 días)</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
