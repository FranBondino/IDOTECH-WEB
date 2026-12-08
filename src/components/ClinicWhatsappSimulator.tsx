"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bot,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Copy,
  FileSpreadsheet,
  Mic,
  PauseCircle,
  Play,
  RotateCcw,
  Send,
  ShieldAlert,
  ShieldCheck,
  Square,
  UserCheck,
  Volume2,
} from "lucide-react";
import {
  CLINIC_DEMO_META,
  CLINIC_SCENARIOS,
  CLINIC_SPECIALISTS,
  COVERAGE_FILTERS,
  createInitialLiveState,
  getNextDemoDate,
  processClinicDemoMessage,
  type ClinicLiveState,
  type ClinicScenarioPreset,
  type CoverageFilter,
  type QuickReplyOption,
} from "@/data/clinic-demo-engine";

interface ChatMessageItem {
  id: string;
  sender: "bot" | "user";
  text: string;
  time: string;
  isAudio?: boolean;
  transcription?: string;
  audioDurationSeconds?: number;
  isEmergency?: boolean;
}

function formatNowTime(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function renderFormattedText(text: string): React.ReactNode[] {
  return text.split("\n").map((line, lineIdx) => {
    const segments = line.split(/(\*\*.*?\*\*|`[^`]+`)/g);
    return (
      <React.Fragment key={`line-${lineIdx}`}>
        {segments.map((seg, segIdx) => {
          if (seg.startsWith("**") && seg.endsWith("**")) {
            return (
              <strong key={`seg-${segIdx}`} className="font-semibold text-ido-ink">
                {seg.slice(2, -2)}
              </strong>
            );
          }
          if (seg.startsWith("`") && seg.endsWith("`")) {
            return (
              <code
                key={`seg-${segIdx}`}
                className="rounded bg-ido-mist px-1 py-0.5 font-mono text-[11px] text-ido-steel"
              >
                {seg.slice(1, -1)}
              </code>
            );
          }
          return <React.Fragment key={`seg-${segIdx}`}>{seg}</React.Fragment>;
        })}
        {lineIdx < text.split("\n").length - 1 && <br />}
      </React.Fragment>
    );
  });
}

const WAVE_HEIGHTS = [35, 65, 92, 48, 82, 54, 72, 95, 60, 42, 78, 36];

export function ClinicWhatsappSimulator({
  id = "simulador-vivo",
  surface = "cream",
  showStandaloneLink = true,
}: {
  id?: string;
  surface?: "cream" | "white";
  showStandaloneLink?: boolean;
}) {
  const [coverageFilter, setCoverageFilter] = useState<CoverageFilter>("Todas");
  const [messages, setMessages] = useState<ChatMessageItem[]>([
    {
      id: "greeting-init",
      sender: "bot",
      text: CLINIC_DEMO_META.greeting,
      time: "09:00",
    },
  ]);
  const [liveState, setLiveState] = useState<ClinicLiveState>(() => createInitialLiveState());
  const [quickReplies, setQuickReplies] = useState<QuickReplyOption[]>([
    {
      label: "Probar filtro cobertura x médico",
      message: CLINIC_SCENARIOS[0].getMessage(getNextDemoDate(2)),
    },
    {
      label: "Simular audio (Whisper)",
      message: CLINIC_SCENARIOS[3].getMessage(getNextDemoDate(2)),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isSilenced, setIsSilenced] = useState(false);
  const [lastLatencyMs, setLastLatencyMs] = useState<number | null>(null);
  const [liveTab, setLiveTab] = useState<"calendar" | "sheets">("calendar");
  const [nextPatientSeq, setNextPatientSeq] = useState(107);
  const [activeAudioId, setActiveAudioId] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSec, setRecordingSec] = useState(0);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const liveStateRef = useRef(liveState);
  const isSilencedRef = useRef(isSilenced);
  const nextSeqRef = useRef(nextPatientSeq);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const recTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const replyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    liveStateRef.current = liveState;
  }, [liveState]);

  useEffect(() => {
    isSilencedRef.current = isSilenced;
  }, [isSilenced]);

  useEffect(() => {
    nextSeqRef.current = nextPatientSeq;
  }, [nextPatientSeq]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (recTimerRef.current) clearInterval(recTimerRef.current);
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  function triggerToast(msg: string) {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 3600);
  }

  function handleSendMessage(rawText: string, options?: { isAudio?: boolean; durationSec?: number }) {
    const trimmed = rawText.trim();
    if (!trimmed || isTyping) return;

    const isAudio = Boolean(options?.isAudio);
    const cleanedDisplay = trimmed.replace(/^nota\s+de\s+voz(?:\s*\(.*?\))?\s*:\s*/i, "");
    const userMsg: ChatMessageItem = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: trimmed,
      time: formatNowTime(),
      isAudio,
      transcription: isAudio ? cleanedDisplay : undefined,
      audioDurationSeconds: options?.durationSec ?? 4,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!options) setInputValue("");
    setQuickReplies([]);
    setIsTyping(true);

    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    replyTimerRef.current = setTimeout(() => {
      const outcome = processClinicDemoMessage(
        {
          rawMessage: trimmed,
          isAudio,
          isSilenced: isSilencedRef.current,
          nextPatientSeq: nextSeqRef.current,
        },
        liveStateRef.current
      );

      setIsTyping(false);
      setLastLatencyMs(outcome.latencyMs);
      setLiveState(outcome.nextState);
      setQuickReplies(outcome.quickReplies);

      if (
        outcome.caseTriggered === "booked" ||
        outcome.caseTriggered === "preadmission" ||
        outcome.caseTriggered === "history"
      ) {
        setNextPatientSeq((s) => s + 1);
        setLiveTab(outcome.caseTriggered === "booked" ? "calendar" : "sheets");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: outcome.replyText,
          time: formatNowTime(),
          isEmergency: outcome.caseTriggered === "emergency",
        },
      ]);
    }, 240);
  }

  function handlePresetClick(preset: ClinicScenarioPreset) {
    const msg = preset.getMessage(getNextDemoDate(2));
    handleSendMessage(msg, { isAudio: preset.isAudio, durationSec: preset.isAudio ? 5 : undefined });
  }

  function handleResetDemo() {
    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    setIsTyping(false);
    setIsSilenced(false);
    setLastLatencyMs(null);
    setNextPatientSeq(107);
    setLiveState(createInitialLiveState());
    setLiveTab("calendar");
    setMessages([
      {
        id: `greeting-${Date.now()}`,
        sender: "bot",
        text: CLINIC_DEMO_META.greeting,
        time: formatNowTime(),
      },
    ]);
    setQuickReplies([
      {
        label: "Probar filtro cobertura x médico",
        message: CLINIC_SCENARIOS[0].getMessage(getNextDemoDate(2)),
      },
      {
        label: "Simular audio (Whisper)",
        message: CLINIC_SCENARIOS[3].getMessage(getNextDemoDate(2)),
      },
    ]);
  }

  function handleToggleHandover() {
    setIsSilenced((prev) => {
      const next = !prev;
      setLiveState((st) => ({
        ...st,
        activityFeed: [
          ...st.activityFeed,
          {
            id: `act-${Date.now()}`,
            type: "info",
            time: formatNowTime(),
            description: next
              ? "IA pausada manualmente por Secretaría (control humano activo; urgencias 24hs siguen activas)."
              : "IA reactivada en modo automático 24/7.",
          },
        ],
      }));
      return next;
    });
  }

  async function handleMicClick() {
    if (isRecording) {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((t) => t.stop());
        mediaStreamRef.current = null;
      }
      if (recTimerRef.current) {
        clearInterval(recTimerRef.current);
        recTimerRef.current = null;
      }
      const duration = Math.max(2, recordingSec);
      setIsRecording(false);
      setRecordingSec(0);
      handleSendMessage(CLINIC_SCENARIOS[3].getMessage(getNextDemoDate(2)), {
        isAudio: true,
        durationSec: duration,
      });
      return;
    }

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      triggerToast("Micrófono no disponible en este dispositivo. Ejecutando nota de voz de ejemplo.");
      handleSendMessage(CLINIC_SCENARIOS[3].getMessage(getNextDemoDate(2)), {
        isAudio: true,
        durationSec: 5,
      });
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setRecordingSec(0);
      recTimerRef.current = setInterval(() => {
        setRecordingSec((s) => s + 1);
      }, 1000);
    } catch {
      triggerToast("Permiso de micrófono omitido. Enviando nota de voz simulada con Whisper.");
      handleSendMessage(CLINIC_SCENARIOS[3].getMessage(getNextDemoDate(2)), {
        isAudio: true,
        durationSec: 5,
      });
    }
  }

  function handleCopyDemoUrl() {
    const url = typeof window !== "undefined" ? `${window.location.origin}/demo-whatsapp` : "https://www.idotech.com.ar/demo-whatsapp";
    navigator.clipboard?.writeText(url).catch(() => {});
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2200);
  }

  const sectionBg = surface === "white" ? "bg-white" : "bg-ido-cream";

  return (
    <section id={id} className={`scroll-mt-24 border-b border-ido-line ${sectionBg} py-16 sm:py-20`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-ido-terracota-text uppercase">
              <span className="h-1.5 w-1.5 bg-ido-terracota" aria-hidden="true" />
              <span>Simulador Interactivo Anonimizado · Salud &amp; Multi-Agenda</span>
            </div>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-ido-ink sm:text-4xl">
              Probá en vivo un asistente de admisión, coberturas y turnos 24/7
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ido-slate sm:text-base">
              Escenario demostrativo 100% ficticio basado en un centro de traumatología y
              rehabilitación multi-profesional. Filtrá coberturas, dispará un escenario clínico o
              escribí tu propia consulta para ver cómo responde y actualiza agenda y planilla en
              tiempo real.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {showStandaloneLink ? (
              <Link
                href="/demo-whatsapp"
                className="inline-flex items-center gap-2 rounded-lg border border-ido-line-strong bg-white px-4 py-2.5 text-xs font-semibold text-ido-ink shadow-ido-sm transition-colors hover:border-ido-steel sm:text-sm"
              >
                <span>Abrir demo en página dedicada</span>
                <ArrowRight className="h-4 w-4 text-ido-steel" aria-hidden="true" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleCopyDemoUrl}
                className="inline-flex items-center gap-2 rounded-lg border border-ido-line-strong bg-ido-cream px-4 py-2.5 text-xs font-semibold text-ido-ink transition-colors hover:border-ido-steel sm:text-sm"
              >
                {linkCopied ? (
                  <>
                    <Check className="h-4 w-4 text-ido-steel" aria-hidden="true" />
                    <span>Enlace copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-ido-steel" aria-hidden="true" />
                    <span>Copiar link compartible (/demo-whatsapp)</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* 4 Telemetry Indicators */}
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-xl border border-ido-line bg-white p-3.5 shadow-ido-sm">
            <div className="font-mono text-[10.5px] font-semibold tracking-wider text-ido-slate uppercase">
              Latencia Último Turno
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-ido-ink">
              {lastLatencyMs !== null ? `${lastLatencyMs} ms` : "Listo · < 350 ms"}
            </div>
          </div>
          <div className="rounded-xl border border-ido-line bg-white p-3.5 shadow-ido-sm">
            <div className="font-mono text-[10.5px] font-semibold tracking-wider text-ido-slate uppercase">
              Guardrail Clínico
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-ido-steel">
              <ShieldCheck className="h-4 w-4 shrink-0 text-ido-terracota-text" aria-hidden="true" />
              <span>Triage urgencias &lt; 10 ms</span>
            </div>
          </div>
          <div className="rounded-xl border border-ido-line bg-white p-3.5 shadow-ido-sm">
            <div className="font-mono text-[10.5px] font-semibold tracking-wider text-ido-slate uppercase">
              Estado Recepción
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-ido-ink">
              {isSilenced ? (
                <>
                  <UserCheck className="h-4 w-4 shrink-0 text-ido-terracota-text" aria-hidden="true" />
                  <span>Pausa · Secretaría</span>
                </>
              ) : (
                <>
                  <Bot className="h-4 w-4 shrink-0 text-ido-steel" aria-hidden="true" />
                  <span>IA Activa 24/7</span>
                </>
              )}
            </div>
          </div>
          <div className="rounded-xl border border-ido-line bg-white p-3.5 shadow-ido-sm">
            <div className="font-mono text-[10.5px] font-semibold tracking-wider text-ido-slate uppercase">
              Sincronización Live
            </div>
            <div className="mt-1 font-mono text-sm font-bold text-ido-steel">
              {liveState.calendarEvents.length} turnos · {liveState.sheetRows.length} CRM
            </div>
          </div>
        </div>

        {/* Coverage × Specialist Interactive Filter Matrix */}
        <div className="mt-6 rounded-2xl border border-ido-line bg-white p-5 shadow-ido-sm sm:p-6">
          <div className="flex flex-col justify-between gap-4 border-b border-ido-line pb-4 lg:flex-row lg:items-center">
            <div>
              <div className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-ido-steel uppercase">
                Filtro de Admisión &amp; Coberturas · {CLINIC_DEMO_META.shortName}
              </div>
              <h3 className="mt-1 text-base font-semibold text-ido-ink sm:text-lg">
                Matriz Cobertura × Especialista antes de confirmar el turno
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por cobertura">
              {COVERAGE_FILTERS.map((cov) => {
                const active = coverageFilter === cov;
                return (
                  <button
                    key={cov}
                    type="button"
                    onClick={() => setCoverageFilter(cov)}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                      active
                        ? "border-ido-steel bg-ido-steel text-white"
                        : "border-ido-line bg-ido-cream text-ido-ink hover:border-ido-steel/50"
                    }`}
                  >
                    {cov}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-xs sm:text-[13px]">
              <thead>
                <tr className="border-b border-ido-line bg-ido-cream/70 font-mono text-[10.5px] text-ido-steel uppercase">
                  <th className="px-3 py-2.5 font-semibold">Profesional / Sector</th>
                  <th className="px-3 py-2.5 font-semibold">Sub-especialidad</th>
                  <th className="px-3 py-2.5 font-semibold">Coberturas cubiertas</th>
                  <th className="px-3 py-2.5 font-semibold">Criterio de admisión</th>
                  <th className="px-3 py-2.5 text-right font-semibold">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ido-line/80">
                {CLINIC_SPECIALISTS.map((sp) => {
                  const matches =
                    coverageFilter === "Todas" || sp.coverages.includes(coverageFilter);
                  return (
                    <tr
                      key={sp.id}
                      className={`transition-opacity ${
                        matches ? "opacity-100" : "bg-ido-cream/35 opacity-45"
                      }`}
                    >
                      <td className="px-3 py-2.5 font-semibold text-ido-ink">{sp.label}</td>
                      <td className="px-3 py-2.5 text-ido-slate">{sp.specialty}</td>
                      <td className="px-3 py-2.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-block rounded border border-ido-line-strong bg-ido-mist px-2 py-0.5 text-[11px] font-medium text-ido-steel">
                            {sp.coveredBadge}
                          </span>
                          {sp.exceptionBadge && (
                            <span className="inline-block rounded border border-ido-warm-border bg-ido-warm-bg px-2 py-0.5 text-[11px] font-semibold text-ido-terracota-text">
                              {sp.exceptionBadge}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-3 py-2.5 text-ido-slate">{sp.admissionRule}</td>
                      <td className="px-3 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            handleSendMessage(
                              `¿${sp.label} atiende por ${
                                coverageFilter === "Todas" ? "Obra Social Provincial" : coverageFilter
                              } para ${sp.specialty}?`
                            )
                          }
                          className="rounded border border-ido-line-strong bg-white px-2.5 py-1 font-mono text-[10.5px] font-semibold text-ido-steel transition-colors hover:bg-ido-mist"
                        >
                          Consultar
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 12-Column Interactive Simulator Workspace */}
        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          {/* Left Column: 7 Golden Scenarios */}
          <div className="rounded-2xl border border-ido-line bg-white p-4 shadow-ido-sm lg:col-span-3">
            <div className="border-b border-ido-line pb-3">
              <div className="font-mono text-[10.5px] font-semibold tracking-wider text-ido-terracota-text uppercase">
                Escenarios de Prueba
              </div>
              <h3 className="mt-0.5 text-sm font-semibold text-ido-ink">
                Disparadores clínicos reales
              </h3>
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {CLINIC_SCENARIOS.map((sc) => {
                const badgeCls =
                  sc.tone === "emergency"
                    ? "border-ido-warm-border bg-ido-warm-bg text-ido-terracota-text"
                    : sc.tone === "guardrail"
                      ? "border-ido-ink/20 bg-ido-ink text-ido-terracota-claro"
                      : sc.tone === "audio"
                        ? "border-ido-steel/25 bg-ido-mist text-ido-steel"
                        : "border-ido-line bg-ido-cream text-ido-steel";
                return (
                  <button
                    key={sc.caseId}
                    type="button"
                    onClick={() => handlePresetClick(sc)}
                    className="group flex w-full items-start gap-2.5 rounded-xl border border-ido-line bg-ido-cream/40 p-2.5 text-left transition-all hover:border-ido-steel/50 hover:bg-ido-mist/45"
                  >
                    <span
                      className={`mt-0.5 shrink-0 rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${badgeCls}`}
                    >
                      {sc.caseId}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-ido-ink group-hover:text-ido-steel">
                        {sc.title}
                      </div>
                      <div className="mt-0.5 text-[11px] leading-snug text-ido-slate">
                        {sc.desc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Column: Interactive WhatsApp Mockup */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-ido-line bg-white shadow-ido-md lg:col-span-5">
            {/* WA Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-ido-ink px-4 py-3 text-white">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-ido-steel text-ido-terracota-claro">
                  <Bot className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-white">
                    {CLINIC_DEMO_META.assistantTitle}
                  </div>
                  <div className="font-mono text-[10.5px] text-ido-bruma">
                    {isSilenced
                      ? "IA en pausa · atiende Secretaría"
                      : `en línea · ${CLINIC_DEMO_META.address}`}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleToggleHandover}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                    isSilenced
                      ? "border-ido-terracota-claro/40 bg-ido-terracota-claro text-ido-ink"
                      : "border-white/20 bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {isSilenced ? (
                    <>
                      <Play className="h-3 w-3" aria-hidden="true" />
                      <span>Reactivar IA</span>
                    </>
                  ) : (
                    <>
                      <PauseCircle className="h-3 w-3" aria-hidden="true" />
                      <span>Pausar IA</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleResetDemo}
                  title="Reiniciar conversación y datos de ejemplo"
                  aria-label="Reiniciar demo"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/8 text-ido-bruma transition-colors hover:bg-white/18 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Guardrail Notice */}
            <div
              className={`flex items-center gap-2 border-b px-3.5 py-2 text-[11px] font-medium ${
                isSilenced
                  ? "border-ido-warm-border bg-ido-warm-bg text-ido-terracota-text"
                  : "border-ido-line bg-ido-mist/60 text-ido-steel"
              }`}
            >
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {isSilenced
                  ? "Modo Secretaría humano activo: el asistente está en pausa (el filtro de urgencias 24hs sigue activo)."
                  : "Guardrails clínicos activos: sin diagnósticos por foto y con triage prioritario 24hs."}
              </span>
            </div>

            {/* Message Stream */}
            <div className="h-[380px] space-y-3 overflow-y-auto bg-ido-cream-alt/65 p-4 sm:h-[420px]">
              {messages.map((msg) => {
                const isBot = msg.sender === "bot";
                if (!isBot && msg.isAudio) {
                  const playing = activeAudioId === msg.id;
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-[88%] rounded-2xl rounded-tr-sm bg-ido-steel px-3.5 py-2.5 text-white shadow-ido-sm">
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveAudioId(playing ? null : msg.id);
                              if (!playing) {
                                setTimeout(() => setActiveAudioId(null), 1800);
                              }
                            }}
                            aria-label="Reproducir nota de voz simulada"
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/20 text-white"
                          >
                            {playing ? (
                              <Volume2 className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
                            ) : (
                              <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </button>
                          <div className="flex h-6 items-end gap-0.5">
                            {WAVE_HEIGHTS.map((h, i) => (
                              <span
                                key={i}
                                className="w-1 rounded-full bg-ido-bruma/85"
                                style={{ height: `${h}%` }}
                              />
                            ))}
                          </div>
                          <span className="font-mono text-[10px] text-ido-bruma">
                            {formatDuration(msg.audioDurationSeconds ?? 4)}
                          </span>
                        </div>
                        {msg.transcription && (
                          <div className="mt-2 rounded-lg border border-white/15 bg-black/20 px-2.5 py-1.5 text-[11px] leading-snug text-ido-cream">
                            <span className="font-mono text-[10px] font-semibold text-ido-terracota-claro uppercase">
                              Whisper · Transcripción:
                            </span>{" "}
                            &ldquo;{msg.transcription}&rdquo;
                          </div>
                        )}
                        <div className="mt-1 text-right font-mono text-[10px] text-ido-bruma/80">
                          {msg.time}
                        </div>
                      </div>
                    </div>
                  );
                }

                if (!isBot) {
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-[86%] rounded-2xl rounded-tr-sm bg-ido-steel px-3.5 py-2.5 text-xs leading-relaxed text-white shadow-ido-sm sm:text-[13px]">
                        <p>{msg.text}</p>
                        <div className="mt-1 text-right font-mono text-[10px] text-ido-bruma/80">
                          {msg.time}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className="flex justify-start">
                    <div
                      className={`max-w-[90%] rounded-2xl rounded-tl-sm border px-3.5 py-2.5 text-xs leading-relaxed shadow-ido-sm sm:text-[13px] ${
                        msg.isEmergency
                          ? "border-l-4 border-ido-warm-border border-l-ido-terracota bg-ido-warm-bg text-ido-ink"
                          : "border-ido-line bg-white text-ido-ink"
                      }`}
                    >
                      {msg.isEmergency && (
                        <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-ido-terracota-text uppercase">
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Alerta Prioritaria · Guardia 24hs</span>
                        </div>
                      )}
                      <div>{renderFormattedText(msg.text)}</div>
                      <div className="mt-1 text-right font-mono text-[10px] text-ido-slate/75">
                        {msg.time}
                      </div>
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-ido-line bg-white px-3.5 py-2 text-xs text-ido-slate">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ido-steel" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ido-steel [animation-delay:0.12s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ido-steel [animation-delay:0.24s]" />
                    <span className="ml-1 font-mono text-[10.5px]">Procesando...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Contextual Quick Replies */}
            {quickReplies.length > 0 && (
              <div className="flex flex-wrap gap-1.5 border-t border-ido-line bg-ido-cream/80 px-3 py-2">
                {quickReplies.map((qr) => (
                  <button
                    key={qr.label}
                    type="button"
                    onClick={() => handleSendMessage(qr.message)}
                    className="rounded-lg border border-ido-steel/30 bg-white px-2.5 py-1 text-[11px] font-semibold text-ido-steel transition-colors hover:bg-ido-steel hover:text-white"
                  >
                    {qr.label}
                  </button>
                ))}
              </div>
            )}

            {/* Toast notice if mic denied */}
            {toastMsg && (
              <div className="border-t border-ido-line bg-ido-mist px-3 py-1.5 text-[11px] font-medium text-ido-steel">
                {toastMsg}
              </div>
            )}

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="flex items-center gap-2 border-t border-ido-line bg-white p-2.5"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={
                  isRecording
                    ? `Grabando nota de voz (${formatDuration(recordingSec)})...`
                    : "Escribí una consulta de ejemplo..."
                }
                disabled={isRecording}
                className="min-w-0 flex-1 rounded-lg border border-ido-line bg-ido-cream/55 px-3 py-2 text-xs text-ido-ink placeholder:text-ido-slate/75 focus:border-ido-steel focus:bg-white focus:outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={handleMicClick}
                title={isRecording ? "Detener y enviar nota de voz" : "Grabar o simular nota de voz (Whisper)"}
                aria-label={isRecording ? "Detener grabación" : "Enviar nota de voz"}
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                  isRecording
                    ? "border-ido-terracota bg-ido-warm-bg text-ido-terracota-text"
                    : "border-ido-line bg-ido-cream text-ido-steel hover:border-ido-steel"
                }`}
              >
                {isRecording ? (
                  <Square className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Mic className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                aria-label="Enviar mensaje"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ido-steel text-white transition-colors hover:bg-ido-steel-hover disabled:opacity-45"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Right Column: Live Google Calendar & CRM Sheets Sync + Activity Feed */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-ido-line bg-white p-4 shadow-ido-sm lg:col-span-4">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ido-line pb-3">
                <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-semibold text-ido-steel uppercase">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-ido-terracota" />
                  <span>Panel Operativo en Vivo</span>
                </div>
                <div className="flex rounded-lg border border-ido-line bg-ido-cream p-0.5">
                  <button
                    type="button"
                    onClick={() => setLiveTab("calendar")}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[10.5px] font-semibold transition-colors ${
                      liveTab === "calendar"
                        ? "bg-ido-steel text-white"
                        : "text-ido-slate hover:text-ido-ink"
                    }`}
                  >
                    <CalendarCheck2 className="h-3 w-3" aria-hidden="true" />
                    <span>Calendar ({liveState.calendarEvents.length})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLiveTab("sheets")}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-mono text-[10.5px] font-semibold transition-colors ${
                      liveTab === "sheets"
                        ? "bg-ido-steel text-white"
                        : "text-ido-slate hover:text-ido-ink"
                    }`}
                  >
                    <FileSpreadsheet className="h-3 w-3" aria-hidden="true" />
                    <span>CRM ({liveState.sheetRows.length})</span>
                  </button>
                </div>
              </div>

              {liveTab === "calendar" ? (
                <div className="mt-3 max-h-[300px] space-y-2.5 overflow-y-auto pr-1">
                  {liveState.calendarEvents.map((evt) => (
                    <div
                      key={evt.id}
                      className={`rounded-xl border p-3 transition-colors ${
                        evt.isNew
                          ? "border-ido-terracota bg-ido-warm-bg/45 shadow-ido-sm"
                          : "border-ido-line bg-ido-cream/40"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded bg-ido-ink px-2 py-0.5 font-mono text-[10.5px] font-semibold text-white">
                          {evt.time} hs
                        </span>
                        {evt.isNew ? (
                          <span className="rounded border border-ido-warm-border bg-ido-warm-bg px-2 py-0.5 font-mono text-[10px] font-bold text-ido-terracota-text uppercase">
                            Nuevo turno
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-ido-steel">
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            Confirmado
                          </span>
                        )}
                      </div>
                      <div className="mt-1.5 text-xs font-semibold text-ido-ink">{evt.title}</div>
                      <div className="mt-1 font-mono text-[10.5px] text-ido-slate">
                        {evt.patientLabel} · {evt.coverage} · {evt.date}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-3 max-h-[300px] overflow-auto rounded-xl border border-ido-line">
                  <table className="w-full min-w-[340px] border-collapse text-left text-[11px]">
                    <thead>
                      <tr className="border-b border-ido-line bg-ido-cream font-mono text-[10px] text-ido-steel uppercase">
                        <th className="px-2.5 py-2">Código</th>
                        <th className="px-2.5 py-2">Cobertura</th>
                        <th className="px-2.5 py-2">Gestión</th>
                        <th className="px-2.5 py-2">Estado</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ido-line/80">
                      {liveState.sheetRows.map((row) => (
                        <tr
                          key={row.id}
                          className={row.isNew ? "bg-ido-warm-bg/50 font-medium" : "bg-white"}
                        >
                          <td className="px-2.5 py-2 font-mono text-ido-ink">
                            {row.patientCode}
                            <span className="block text-[9.5px] text-ido-slate">
                              {row.timestamp} · {row.dniMasked}
                            </span>
                          </td>
                          <td className="px-2.5 py-2 text-ido-steel">{row.coverage}</td>
                          <td className="px-2.5 py-2 text-ido-ink">{row.service}</td>
                          <td className="px-2.5 py-2">
                            <span className="inline-block rounded border border-ido-line-strong bg-ido-mist px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-ido-steel">
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Live Activity Feed */}
            <div className="rounded-xl border border-ido-line bg-ido-ink p-3.5 text-white">
              <div className="flex items-center justify-between border-b border-white/12 pb-2 font-mono text-[10px] font-semibold tracking-wider text-ido-terracota-claro uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Actividad en vivo</span>
                </span>
                <span className="text-ido-bruma">{liveState.activityFeed.length} eventos</span>
              </div>
              <div className="mt-2 max-h-[125px] space-y-1.5 overflow-y-auto pr-1 text-[11px]">
                {liveState.activityFeed
                  .slice()
                  .reverse()
                  .map((item) => (
                    <div key={item.id} className="flex items-start gap-2 leading-snug text-ido-cream/90">
                      <span className="mt-0.5 shrink-0 font-mono text-[10px] text-ido-terracota-claro">
                        [{item.time}]
                      </span>
                      <span>{item.description}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>

        {/* Honest Technical Footnote */}
        <p className="mt-5 text-xs leading-relaxed text-ido-slate">
          Nota demostrativa: todos los datos, códigos de pacientes, especialidades y coberturas de
          este simulador son 100% ficticios y anonimizados. En producción con IDO Tech conectamos
          este flujo sobre WhatsApp Cloud API oficial, OpenAI, transcripción real de audios con
          Whisper, Google Calendar, planillas o CRM/turneros vigentes y calibración lingüística de
          Lic. Jorgelina Vernuccio.
        </p>
      </div>
    </section>
  );
}
