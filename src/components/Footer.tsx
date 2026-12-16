import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { InstagramMark } from "./InstagramMark";
import { StaggerGrid, StaggerItem } from "./MotionPrimitives";
import { COMPANY_CONTACT } from "@/data/site-content";

export function Footer() {
  return (
    <footer className="overflow-x-clip bg-ido-ink pt-12 pb-20 text-white sm:pt-14 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerGrid
          stagger={0.08}
          amount={0.05}
          className="grid gap-10 border-b border-white/12 pb-10 md:grid-cols-12"
        >
          <StaggerItem y={20} className="space-y-3 md:col-span-5">
            <BrandLogo variant="dark" height={38} />
            <p className="text-xs leading-relaxed text-ido-bruma/85 sm:text-sm">
              <strong className="text-white">
                IDO Tech · Ingeniería de Oportunidades · Rosario, Santa Fe,
                Argentina
              </strong>{" "}
              — Posicionamiento SEO en Google y en IA (GEO), automatizaciones
              de WhatsApp con IA, desarrollo web y software a medida, inglés
              corporativo y capacitación para empresas en Argentina y
              Latinoamérica.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ido-bruma/85">
              <a
                href={`mailto:${COMPANY_CONTACT.email}`}
                className="transition-colors hover:text-white"
              >
                {COMPANY_CONTACT.email}
              </a>
              <a
                href={COMPANY_CONTACT.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram oficial de IDO Tech (@ido_tech)"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <InstagramMark className="h-3.5 w-3.5 shrink-0" />
                <span>{COMPANY_CONTACT.instagramHandle}</span>
              </a>
            </div>
          </StaggerItem>

          <StaggerItem y={20} className="md:col-span-4">
            <h2 className="font-mono text-xs font-bold tracking-wider text-ido-terracota-claro uppercase">
              Servicios B2B
            </h2>
            <ul className="mt-3.5 space-y-2 text-sm font-medium text-ido-bruma">
              <li>
                <Link href="/servicios" className="transition-colors hover:text-white">
                  Todos los servicios B2B
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/seo-geo"
                  className="transition-colors hover:text-white"
                >
                  Diagnóstico (&lt; 1 semana) &amp; Posicionamiento SEO / GEO
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/automatizacion-whatsapp-ia"
                  className="transition-colors hover:text-white"
                >
                  Automatizaciones WhatsApp &amp; IA 24/7
                </Link>
              </li>
              <li>
                <Link
                  href="/demo-whatsapp"
                  className="transition-colors hover:text-white"
                >
                  Demo Interactiva WhatsApp IA
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/desarrollo-software"
                  className="transition-colors hover:text-white"
                >
                  Desarrollo Web SEO/GEO &amp; Software
                </Link>
              </li>
              <li>
                <Link
                  href="/servicios/ingles-esp-equipos"
                  className="transition-colors hover:text-white"
                >
                  Inglés ESP &amp; Equipos Productivos
                </Link>
              </li>
            </ul>
          </StaggerItem>

          <StaggerItem y={20} className="md:col-span-3">
            <h2 className="font-mono text-xs font-bold tracking-wider text-ido-terracota-claro uppercase">
              Casos, Guías &amp; IA
            </h2>
            <ul className="mt-3.5 space-y-2 text-sm font-medium text-ido-bruma">
              <li>
                <Link
                  href="/casos"
                  className="transition-colors hover:text-white"
                >
                  Casos Reales Verificados
                </Link>
              </li>
              <li>
                <Link
                  href="/guias/posicionamiento-geo-ia-rosario-argentina"
                  className="transition-colors hover:text-white"
                >
                  Guía SEO &amp; GEO (Rosario)
                </Link>
              </li>
              <li>
                <Link
                  href="/guias/automatizacion-whatsapp-ia-empresas-argentina"
                  className="transition-colors hover:text-white"
                >
                  Guía WhatsApp IA Empresas
                </Link>
              </li>
              <li>
                <Link
                  href="/formacion-it-ia"
                  className="transition-colors hover:text-white"
                >
                  Formación IT &amp; IA
                </Link>
              </li>
              <li>
                <Link
                  href="/nosotros"
                  className="transition-colors hover:text-white"
                >
                  Quiénes somos
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="transition-colors hover:text-white"
                >
                  Contacto Directo
                </Link>
              </li>
              <li className="flex flex-wrap gap-3 font-mono text-xs">
                <a
                  href="/llms.txt"
                  className="transition-colors hover:text-white"
                >
                  /llms.txt
                </a>
                <a
                  href="/llms-full.txt"
                  className="transition-colors hover:text-white"
                >
                  /llms-full.txt
                </a>
              </li>
            </ul>
          </StaggerItem>
        </StaggerGrid>

        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-ido-bruma/75 sm:flex-row sm:items-center sm:pr-36">
          <span>
            Sin garantías artificiales de posicionamiento. Evidencia técnica y
            lenguaje calibrado.
          </span>
          <span>
            Ing. Francisco Bondino &amp; Lic. Jorgelina Vernuccio · 2026
          </span>
        </div>
      </div>
    </footer>
  );
}
