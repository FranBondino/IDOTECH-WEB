"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const NAV_ITEMS = [
  { id: "servicios", label: "Servicios", href: "/servicios" },
  { id: "demo-whatsapp", label: "Demo WhatsApp", href: "/demo-whatsapp" },
  { id: "formacion", label: "Formación IT & IA", href: "/formacion-it-ia" },
  {
    id: "equipos-esp",
    label: "Equipos & Inglés ESP",
    href: "/servicios/ingles-esp-equipos",
  },
  { id: "nosotros", label: "Quiénes somos", href: "/nosotros" },
  { id: "contacto", label: "Contacto", href: "/contacto" },
];

function isPathActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/servicios") {
    return (
      pathname === "/servicios" ||
      (pathname.startsWith("/servicios/") &&
        !pathname.startsWith("/servicios/ingles-esp-equipos"))
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const hasDarkHero = pathname === "/" || pathname === "/formacion-it-ia";

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const updateScroll = () => {
      const heroEl =
        document.getElementById("inicio") ??
        document.querySelector("main section");
      if (heroEl) {
        setScrolled(heroEl.getBoundingClientRect().bottom <= 78);
      } else {
        setScrolled(window.scrollY > 480);
      }
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, [pathname]);

  const isDarkNav = hasDarkHero && !scrolled;

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${
        isDarkNav
          ? "border-white/10 bg-ido-ink/94 text-[#F7F5F0]"
          : "border-ido-ink/10 bg-ido-cream/94 text-ido-ink"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded-md focus-visible:outline-2"
          aria-label="IDO Tech · Ir al inicio"
        >
          <BrandLogo
            variant={isDarkNav ? "dark" : "light"}
            height={46}
            className="h-10 w-auto sm:h-11 lg:h-12"
          />
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-0.5 xl:gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isPathActive(pathname, item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-2.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors xl:px-3.5 xl:text-sm ${
                  isDarkNav
                    ? isActive
                      ? "font-semibold text-white"
                      : "text-ido-bruma/85 hover:text-white"
                    : isActive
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
            className={`hidden items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:inline-flex ${
              isDarkNav
                ? "bg-[#E4E2DD] text-ido-ink hover:bg-white"
                : "bg-ido-ink text-ido-cream hover:bg-ido-steel"
            }`}
          >
            <span>Solicitar diagnóstico</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors lg:hidden ${
              isDarkNav
                ? "border-white/20 bg-white/5 text-[#F7F5F0]"
                : "border-ido-ink/15 bg-ido-cream text-ido-ink"
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`overflow-hidden border-t lg:hidden ${
              isDarkNav
                ? "border-white/12 bg-ido-ink"
                : "border-ido-ink/10 bg-ido-cream"
            }`}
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
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isDarkNav
                        ? isActive
                          ? "bg-white/10 font-semibold text-white"
                          : "text-ido-bruma hover:bg-white/6 hover:text-white"
                        : isActive
                          ? "bg-ido-ink/6 font-semibold text-ido-ink"
                          : "text-ido-ink hover:bg-ido-ink/[0.04]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/contacto?servicio=diagnostico"
                onClick={() => setMobileOpen(false)}
                className={`mt-2 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold ${
                  isDarkNav
                    ? "bg-[#E4E2DD] text-ido-ink hover:bg-white"
                    : "bg-ido-ink text-ido-cream"
                }`}
              >
                <span>Diagnóstico en menos de una semana</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
