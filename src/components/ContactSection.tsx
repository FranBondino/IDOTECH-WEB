"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { SERVICE_OPTIONS, type ServiceKey } from "@/data/site-content";
import { Reveal } from "./MotionPrimitives";

interface FormErrors {
  nombre?: string;
  email?: string;
  sitio?: string;
  servicio?: string;
  mensaje?: string;
}

export function ContactSection({
  selectedService,
  onChangeService,
  showHeader = true,
}: {
  selectedService: ServiceKey | "";
  onChangeService: (value: ServiceKey | "") => void;
  showHeader?: boolean;
}) {
  const [nombre, setNombre] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [email, setEmail] = useState("");
  const [sitio, setSitio] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedService && errors.servicio) {
      setErrors((prev) => ({ ...prev, servicio: undefined }));
    }
  }, [selectedService, errors.servicio]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (nombre.trim().length < 2) {
      next.nombre = "Ingresá tu nombre y apellido (al menos 2 caracteres).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Ingresá un correo electrónico válido (ej. nombre@empresa.com).";
    }
    if (sitio.trim()) {
      try {
        const parsed = new URL(sitio.trim());
        if (!["http:", "https:"].includes(parsed.protocol)) {
          next.sitio = "Incluí https:// al comienzo del sitio web.";
        }
      } catch {
        next.sitio = "Si cargás un sitio, incluí https:// al comienzo.";
      }
    }
    if (!selectedService) {
      next.servicio = "Seleccioná una línea de interés para continuar.";
    }
    if (mensaje.trim().length < 10) {
      next.mensaje =
        "Escribí al menos 10 caracteres describiendo tu necesidad actual.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const optionLabel =
      SERVICE_OPTIONS.find((opt) => opt.value === selectedService)?.label ??
      selectedService;

    const lines = [
      "Hola equipo de IDO Tech, les escribo desde la web:",
      `- Línea de interés: ${optionLabel}`,
      `- Nombre: ${nombre.trim()}`,
      empresa.trim() ? `- Empresa / Organización: ${empresa.trim()}` : null,
      `- Email: ${email.trim()}`,
      sitio.trim() ? `- Sitio actual: ${sitio.trim()}` : null,
      `- Consulta: ${mensaje.trim()}`,
    ].filter(Boolean);

    setSubmittedBrief(lines.join("\n"));
    setCopied(false);
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  const handleCopy = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const encodedBrief = submittedBrief ? encodeURIComponent(submittedBrief) : "";
  const encodedSubject = encodeURIComponent(
    `Consulta B2B IDO Tech — ${nombre.trim() || "Nueva consulta"}`
  );

  return (
    <section
      id="contacto"
      className={`bg-ido-cream ${showHeader ? "py-16 sm:py-24" : "py-12 sm:py-16"}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <Reveal>
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-ido-terracota-text uppercase">
                <span
                  className="h-1.5 w-1.5 bg-ido-terracota"
                  aria-hidden="true"
                />
                <span>06 / Contacto Directo</span>
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-4xl">
                Empecemos por la evidencia real de tu ecosistema
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ido-slate">
                Hablás directamente con los socios fundadores. Elegí el frente
                prioritario y prepará tu consulta lista para WhatsApp o correo.
              </p>
            </div>
          </Reveal>
        )}

        <div className={`${showHeader ? "mt-10" : ""} grid gap-6 lg:grid-cols-12`}>
          {/* Left direct channels */}
          <Reveal delay={0.06} className="space-y-4 lg:col-span-5">
            <div className="rounded-[3px] border border-ido-line bg-white p-5">
              <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-ido-terracota-text uppercase">
                Dirección Técnica &amp; Formación IT/IA
              </span>
              <a
                href="https://wa.me/5493415596906"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 flex items-center gap-2 text-base font-semibold text-ido-ink transition-colors hover:text-ido-steel"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-ido-steel"
                  aria-hidden="true"
                />
                <span>Ing. Francisco Bondino · +54 9 341 559-6906</span>
              </a>
              <p className="mt-1.5 text-xs leading-relaxed text-ido-slate sm:text-[13px]">
                SEO técnico, JSON-LD, desarrollo web/software, automatizaciones
                WhatsApp/CRM y talleres IT &amp; IA.
              </p>
            </div>

            <div className="rounded-[3px] border border-ido-line bg-white p-5">
              <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-ido-terracota-text uppercase">
                Dirección Lingüística &amp; Comunicación
              </span>
              <a
                href="https://wa.me/5493413582143"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 flex items-center gap-2 text-base font-semibold text-ido-ink transition-colors hover:text-ido-steel"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-ido-steel"
                  aria-hidden="true"
                />
                <span>Lic. Jorgelina Vernuccio · +54 9 341 358-2143</span>
              </a>
              <p className="mt-1.5 text-xs leading-relaxed text-ido-slate sm:text-[13px]">
                Regulación conversacional en CRM, Inglés ESP para presentaciones
                de valor y dinámicas psicosociales de equipos.
              </p>
            </div>

            <div className="rounded-[3px] border border-ido-line bg-white p-5">
              <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-ido-steel uppercase">
                Correo &amp; Plaza Base
              </span>
              <a
                href="mailto:franbondino@gmail.com"
                className="mt-1.5 flex items-center gap-2 text-base font-semibold text-ido-ink transition-colors hover:text-ido-steel"
              >
                <Mail
                  className="h-4 w-4 shrink-0 text-ido-steel"
                  aria-hidden="true"
                />
                <span>franbondino@gmail.com</span>
              </a>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs leading-relaxed text-ido-slate sm:text-[13px]">
                <MapPin
                  className="h-3.5 w-3.5 shrink-0 text-ido-steel"
                  aria-hidden="true"
                />
                <span>
                  Rosario, Santa Fe, Argentina · Argentina, LATAM y cuentas ES/EN.
                </span>
              </p>
            </div>
          </Reveal>

          {/* Right Form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="rounded-[3px] border border-ido-line bg-white p-6 sm:p-7">
              <form id="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="nombre"
                      className="block text-xs font-semibold text-ido-ink sm:text-sm"
                    >
                      Nombre y apellido *
                    </label>
                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      required
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      placeholder="Ej. Carolina Méndez"
                      aria-invalid={Boolean(errors.nombre)}
                      aria-describedby={errors.nombre ? "error-nombre" : undefined}
                      className="mt-1.5 w-full rounded-[3px] border border-ido-line-strong bg-ido-cream/50 px-3.5 py-2.5 text-sm text-ido-ink placeholder:text-ido-slate/65 focus:border-ido-steel focus:bg-white focus:outline-none"
                    />
                    {errors.nombre && (
                      <p
                        id="error-nombre"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-ido-terracota-text"
                      >
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.nombre}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="empresa"
                      className="block text-xs font-semibold text-ido-ink sm:text-sm"
                    >
                      Empresa u organización
                    </label>
                    <input
                      id="empresa"
                      name="empresa"
                      type="text"
                      value={empresa}
                      onChange={(e) => setEmpresa(e.target.value)}
                      placeholder="Opcional para mentoría 1-a-1"
                      className="mt-1.5 w-full rounded-[3px] border border-ido-line-strong bg-ido-cream/50 px-3.5 py-2.5 text-sm text-ido-ink placeholder:text-ido-slate/65 focus:border-ido-steel focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-ido-ink sm:text-sm"
                    >
                      Correo electrónico *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nombre@empresa.com.ar"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "error-email" : undefined}
                      className="mt-1.5 w-full rounded-[3px] border border-ido-line-strong bg-ido-cream/50 px-3.5 py-2.5 text-sm text-ido-ink placeholder:text-ido-slate/65 focus:border-ido-steel focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-ido-terracota-text"
                      >
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="sitio"
                      className="block text-xs font-semibold text-ido-ink sm:text-sm"
                    >
                      Sitio web actual
                    </label>
                    <input
                      id="sitio"
                      name="sitio"
                      type="url"
                      value={sitio}
                      onChange={(e) => setSitio(e.target.value)}
                      placeholder="https://tuempresa.com.ar"
                      aria-invalid={Boolean(errors.sitio)}
                      aria-describedby={errors.sitio ? "error-sitio" : undefined}
                      className="mt-1.5 w-full rounded-[3px] border border-ido-line-strong bg-ido-cream/50 px-3.5 py-2.5 text-sm text-ido-ink placeholder:text-ido-slate/65 focus:border-ido-steel focus:bg-white focus:outline-none"
                    />
                    {errors.sitio && (
                      <p
                        id="error-sitio"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-ido-terracota-text"
                      >
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.sitio}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="servicio"
                    className="block text-xs font-semibold text-ido-ink sm:text-sm"
                  >
                    Línea de interés principal *
                  </label>
                  <select
                    id="servicio"
                    name="servicio"
                    required
                    value={selectedService}
                    onChange={(e) =>
                      onChangeService(e.target.value as ServiceKey | "")
                    }
                    aria-invalid={Boolean(errors.servicio)}
                    aria-describedby={errors.servicio ? "error-servicio" : undefined}
                    className="mt-1.5 w-full rounded-[3px] border border-ido-line-strong bg-ido-cream/50 px-3.5 py-2.5 text-sm font-medium text-ido-ink focus:border-ido-steel focus:bg-white focus:outline-none"
                  >
                    <option value="">Seleccioná una opción...</option>
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {errors.servicio && (
                    <p
                      id="error-servicio"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-ido-terracota-text"
                    >
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{errors.servicio}</span>
                    </p>
                  )}
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="mensaje"
                    className="block text-xs font-semibold text-ido-ink sm:text-sm"
                  >
                    Objetivo o situación actual *
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows={4}
                    required
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    placeholder="Contanos qué plataforma usás hoy (Wix, WordPress, sistema propio), desafío comercial o qué necesita tu equipo..."
                    aria-invalid={Boolean(errors.mensaje)}
                    aria-describedby={errors.mensaje ? "error-mensaje" : undefined}
                    className="mt-1.5 w-full rounded-[3px] border border-ido-line-strong bg-ido-cream/50 px-3.5 py-2.5 text-sm text-ido-ink placeholder:text-ido-slate/65 focus:border-ido-steel focus:bg-white focus:outline-none"
                  />
                  {errors.mensaje && (
                    <p
                      id="error-mensaje"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-ido-terracota-text"
                    >
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{errors.mensaje}</span>
                    </p>
                  )}
                </div>

                <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <span className="text-xs text-ido-slate">
                    Genera tu resumen listo para enviar por WhatsApp o correo
                    en un clic.
                  </span>
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[3px] bg-ido-steel px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-ido-steel-hover"
                  >
                    <span>Preparar consulta</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>

              <AnimatePresence>
                {submittedBrief && (
                  <motion.div
                    ref={resultRef}
                    tabIndex={-1}
                    id="contact-result"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22 }}
                    className="mt-6 rounded-[3px] border border-[#C3D6D5] bg-ido-mist/70 p-4 focus:outline-none"
                  >
                    <h3 className="text-sm font-semibold text-ido-ink">
                      Consulta lista para enviar a IDO Tech
                    </h3>
                    <pre className="mt-2.5 overflow-x-auto rounded-lg border border-ido-line bg-white p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap text-ido-ink">
                      {submittedBrief}
                    </pre>

                    <div className="mt-3.5 flex flex-wrap gap-2">
                      <a
                        href={`https://wa.me/5493415596906?text=${encodedBrief}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-ido-steel px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-ido-steel-hover"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp Fran</span>
                      </a>
                      <a
                        href={`https://wa.me/5493413582143?text=${encodedBrief}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-ido-line-strong bg-white px-3.5 py-2 text-xs font-bold text-ido-ink transition-colors hover:border-ido-steel"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp Jorgelina</span>
                      </a>
                      <a
                        href={`mailto:franbondino@gmail.com?subject=${encodedSubject}&body=${encodedBrief}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-ido-line-strong bg-white px-3.5 py-2 text-xs font-bold text-ido-ink transition-colors hover:border-ido-steel"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enviar por Correo</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-ido-line-strong bg-white px-3.5 py-2 text-xs font-bold text-ido-steel transition-colors hover:border-ido-steel"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
