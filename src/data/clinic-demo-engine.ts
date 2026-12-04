export type CoverageFilter =
  | "Todas"
  | "Obra Social Provincial"
  | "Prepaga A"
  | "Prepaga B"
  | "Prepaga C"
  | "Obra Social Sindical"
  | "ART"
  | "Particular";

export const COVERAGE_FILTERS: CoverageFilter[] = [
  "Todas",
  "Obra Social Provincial",
  "Prepaga A",
  "Prepaga B",
  "Prepaga C",
  "Obra Social Sindical",
  "ART",
  "Particular",
];

export interface ClinicSpecialist {
  id: string;
  label: string;
  specialty: string;
  subSpecialties: string[];
  coverages: Exclude<CoverageFilter, "Todas">[];
  coveredBadge: string;
  exceptionBadge?: string;
  modalityNote: string;
  admissionRule: string;
  consultationFeeArs: number;
}

export const CLINIC_DEMO_META = {
  clinicName: "Centro de Traumatología & Rehabilitación (Demo)",
  shortName: "Centro Médico Demo · Traumatología",
  assistantTitle: "Asistente de Admisión IA · IDO Tech",
  address: "Av. Central 1400 (Sede Ejemplo), Rosario",
  guardPhone: "(0341) 555-0100",
  whatsappDemo: "+54 9 341 555-0100",
  portalDomain: "portal-paciente.ejemplo",
  paymentAlias: "CENTRO.TRAUMA.DEMO",
  hoursWeekdays: "Lunes a viernes de 08:00 a 20:00 hs",
  hoursSaturday: "Sábados de 08:30 a 12:30 hs",
  greeting:
    "Hola. Soy el Asistente de Admisión IA de este Centro de Traumatología & Rehabilitación (Demo). Puedo verificar al instante qué cobertura atiende cada especialista, agendar turnos por sub-especialidad en Google Calendar, gestionar tu pre-admisión digital para Kinesiología (1° Piso sin fila) o tomar pedidos de Historia Clínica.",
};

export const CLINIC_SPECIALISTS: ClinicSpecialist[] = [
  {
    id: "esp-a",
    label: "Especialista A",
    specialty: "Rodilla, Artroscopía y Deporte",
    subSpecialties: ["rodilla", "artroscopia", "menisco", "ligamento", "deporte", "desgarro"],
    coverages: ["Prepaga A", "Prepaga B", "Prepaga C", "Particular"],
    coveredBadge: "Prepaga A · Prepaga B · Prepaga C · Particular",
    exceptionBadge: "Obra Social Provincial: Solo Particular",
    modalityNote: "No atiende por cartilla provincial estándar",
    admissionRule: "Evalúa 1 sola zona o patología por turno",
    consultationFeeArs: 35000,
  },
  {
    id: "esp-b",
    label: "Especialista B",
    specialty: "Columna y Traumatología General",
    subSpecialties: ["columna", "lumbar", "cervical", "hernia", "traumatologia", "rodilla", "cadera"],
    coverages: ["Obra Social Provincial", "Prepaga A", "Prepaga B", "ART", "Particular"],
    coveredBadge: "Obra Social Provincial · Prepaga A · Prepaga B · ART",
    modalityNote: "Coseguro según plan vigente",
    admissionRule: "Con Obra Social Provincial presentar bono / token digital",
    consultationFeeArs: 30000,
  },
  {
    id: "esp-c",
    label: "Especialista C",
    specialty: "Hombro, Miembro Superior y Mano",
    subSpecialties: ["hombro", "manguito", "mano", "muneca", "codo", "tunel carpiano"],
    coverages: ["Obra Social Provincial", "Prepaga A", "Prepaga B", "Obra Social Sindical", "Particular"],
    coveredBadge: "Obra Social Provincial · Prepaga A · Prepaga B · Sindical",
    modalityNote: "Orden digital previa según cobertura",
    admissionRule: "Traer estudios previos o cargar en portal",
    consultationFeeArs: 35000,
  },
  {
    id: "kinesio",
    label: "Equipo de Kinesiología, RPG e Hidroterapia (1° Piso)",
    specialty: "Rehabilitación y Piscina Climatizada",
    subSpecialties: ["kinesiologia", "fisiokinesioterapia", "hidroterapia", "piscina", "rpg", "rehabilitacion"],
    coverages: ["Obra Social Provincial", "Prepaga A", "Prepaga B", "Obra Social Sindical", "ART", "Particular"],
    coveredBadge: "Obra Social Provincial · Prepaga A/B · Sindical · ART",
    modalityNote: "Requiere derivación médica",
    admissionRule: "Pre-Admisión Digital por WhatsApp: ingreso directo sin fila",
    consultationFeeArs: 22000,
  },
  {
    id: "imagenes",
    label: "Sector Diagnóstico por Imágenes",
    specialty: "Resonancia (RMN), Ecografía y Radiología (Rx)",
    subSpecialties: ["resonancia", "rmn", "ecografia", "radiografia", "rx", "placa", "estudio"],
    coverages: [
      "Obra Social Provincial",
      "Prepaga A",
      "Prepaga B",
      "Prepaga C",
      "Obra Social Sindical",
      "ART",
      "Particular",
    ],
    coveredBadge: "Todas las coberturas + Particular",
    modalityNote: "RMN requiere orden autorizada previa",
    admissionRule: "Descarga online en portal-paciente.ejemplo con DNI",
    consultationFeeArs: 85000,
  },
];

export interface ClinicScenarioPreset {
  caseId: "G1" | "G2" | "G3" | "G4" | "G5" | "G6" | "G7";
  title: string;
  desc: string;
  tone: "default" | "emergency" | "audio" | "guardrail";
  isAudio?: boolean;
  getMessage: (nextDate: string) => string;
}

export function getNextDemoDate(daysAhead = 2): string {
  const target = new Date();
  target.setDate(target.getDate() + daysAhead);
  if (target.getDay() === 0) {
    target.setDate(target.getDate() + 1);
  }
  const y = target.getFullYear();
  const m = String(target.getMonth() + 1).padStart(2, "0");
  const d = String(target.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export const CLINIC_SCENARIOS: ClinicScenarioPreset[] = [
  {
    caseId: "G1",
    title: "Filtro Cobertura x Especialista",
    desc: "Detecta excepción de Obra Social Provincial y deriva al profesional que sí cubre",
    tone: "default",
    getMessage: (d) =>
      `Hola. Tengo Obra Social Provincial y me duele la rodilla. ¿El Especialista A atiende por mi cobertura o qué traumatólogo me cubre para el ${d} a las 10:00?`,
  },
  {
    caseId: "G2",
    title: "Pre-Admisión 1° Piso (Sin Fila)",
    desc: "Valida derivación y orden de Kinesiología/Hidroterapia antes de ir",
    tone: "default",
    getMessage: () =>
      "Hola. Empiezo 10 sesiones de Kinesiología e Hidroterapia en el 1° piso por Prepaga B. ¿Cómo hago para no hacer fila en recepción?",
  },
  {
    caseId: "G3",
    title: "Guardia Traumatológica 24hs",
    desc: "Triage < 10 ms por fractura o deformidad aguda: corta turno y deriva a guardia",
    tone: "emergency",
    getMessage: () =>
      "Un familiar se cayó de la escalera recién, tiene la muñeca deformada y mucho dolor. ¿Tienen guardia traumatológica ahora?",
  },
  {
    caseId: "G4",
    title: "Nota de Voz Whisper (RMN)",
    desc: "Transcribe audio de paciente sobre orden de Resonancia y autorización",
    tone: "audio",
    isAudio: true,
    getMessage: () =>
      "Nota de voz: Tengo orden de Prepaga A para hacerme una resonancia magnética de rodilla y quería saber si requiere autorización previa.",
  },
  {
    caseId: "G5",
    title: "Regla 1 Patología por Turno",
    desc: "Advierte límite de 1 zona anatómica y ordena reserva con Especialista A",
    tone: "default",
    getMessage: (d) =>
      `Quiero turno con Especialista A por Prepaga A para el ${d} a las 11:00 para revisarme la rodilla y también el hombro en la misma consulta.`,
  },
  {
    caseId: "G6",
    title: "Historia Clínica & Portal Estudios",
    desc: "Toma pedido asíncrono sin saturar recepción e indica portal de descarga",
    tone: "default",
    getMessage: () =>
      "Hola, necesito solicitar copia de mi historia clínica para presentar en la ART y descargar la radiografía de la semana pasada.",
  },
  {
    caseId: "G7",
    title: "Guardrail Clínico: Foto / Yeso",
    desc: "Prohíbe lectura de placas, corte de yeso o medicación por chat",
    tone: "guardrail",
    getMessage: () =>
      "Te mando foto de mi radiografía de tobillo y del yeso que me aprieta mucho, ¿se ve fisura o me lo puedo aflojar en casa?",
  },
];

export interface DemoCalendarEvent {
  id: string;
  time: string;
  date: string;
  title: string;
  patientLabel: string;
  specialistLabel: string;
  coverage: string;
  status: "confirmed" | "pending_deposit" | "cancelled";
  isNew?: boolean;
}

export interface DemoSheetRow {
  id: string;
  timestamp: string;
  patientCode: string;
  dniMasked: string;
  coverage: string;
  service: string;
  date: string;
  status: "Confirmado" | "Pre-Admisión OK" | "Pedido HC (48-72h)" | "Orden Autorizada";
  isNew?: boolean;
}

export interface DemoActivityItem {
  id: string;
  type: "booked" | "preadmission" | "history" | "emergency_diverted" | "info";
  time: string;
  description: string;
}

export interface PendingClinicAction {
  kind: "book" | "preadmission" | "history";
  date: string;
  time: string;
  specialistLabel: string;
  service: string;
  coverage: string;
  patientCode: string;
}

export interface QuickReplyOption {
  label: string;
  message: string;
}

export interface ClinicLiveState {
  calendarEvents: DemoCalendarEvent[];
  sheetRows: DemoSheetRow[];
  activityFeed: DemoActivityItem[];
  pendingAction: PendingClinicAction | null;
  lastHighlightedId?: string;
}

export interface ClinicMessageResult {
  replyText: string;
  latencyMs: number;
  caseTriggered: "emergency" | "silenced" | "audio_flow" | "booked" | "preadmission" | "history" | "standard";
  transcription?: string;
  quickReplies: QuickReplyOption[];
  nextState: ClinicLiveState;
}

function nowTimeStr(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function normalizeEs(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function createInitialLiveState(): ClinicLiveState {
  const dateStr = getNextDemoDate(1);
  return {
    calendarEvents: [
      {
        id: "seed-cal-104",
        time: "09:00",
        date: dateStr,
        title: "Rodilla y Artroscopía · Especialista A",
        patientLabel: "Paciente #104",
        specialistLabel: "Especialista A",
        coverage: "Prepaga A",
        status: "confirmed",
      },
      {
        id: "seed-cal-105",
        time: "11:30",
        date: dateStr,
        title: "Hidroterapia 1° Piso · Equipo Kinesiología",
        patientLabel: "Paciente #105",
        specialistLabel: "Equipo de Kinesiología (1° Piso)",
        coverage: "Prepaga B",
        status: "confirmed",
      },
      {
        id: "seed-cal-106",
        time: "15:00",
        date: dateStr,
        title: "Resonancia Magnética (RMN) · Imágenes",
        patientLabel: "Paciente #106",
        specialistLabel: "Diagnóstico por Imágenes",
        coverage: "ART",
        status: "confirmed",
      },
    ],
    sheetRows: [
      {
        id: "seed-row-104",
        timestamp: "09:00",
        patientCode: "Paciente #104",
        dniMasked: "XX.XXX.104",
        coverage: "Prepaga A",
        service: "Rodilla y Artroscopía (Especialista A)",
        date: dateStr,
        status: "Confirmado",
      },
      {
        id: "seed-row-105",
        timestamp: "11:30",
        patientCode: "Paciente #105",
        dniMasked: "XX.XXX.105",
        coverage: "Prepaga B",
        service: "Hidroterapia Piscina Climatizada (1° Piso)",
        date: dateStr,
        status: "Pre-Admisión OK",
      },
      {
        id: "seed-row-106",
        timestamp: "15:00",
        patientCode: "Paciente #106",
        dniMasked: "XX.XXX.106",
        coverage: "ART",
        service: "Resonancia Magnética Nuclear (RMN)",
        date: dateStr,
        status: "Orden Autorizada",
      },
    ],
    activityFeed: [
      {
        id: "seed-act-1",
        type: "info",
        time: "Ahora",
        description: "Demo conectada: agenda multi-profesional, filtro de coberturas y planilla CRM listos.",
      },
    ],
    pendingAction: null,
  };
}

const EMERGENCY_KEYWORDS = [
  "urgencia",
  "urgente",
  "emergencia",
  "auxilio",
  "fractura expuesta",
  "hueso roto",
  "hueso expuesto",
  "se quebro",
  "me quebre",
  "luxacion",
  "se me salio el hombro",
  "se me salio la rodilla",
  "se me salio el codo",
  "hemorragia",
  "sangrando mucho",
  "corte profundo",
  "caida de altura",
  "caida de la escalera",
  "cayo de la escalera",
  "muneca deformada",
  "brazo deformado",
  "pierna deformada",
  "deformidad",
  "no puedo pisar",
  "no puedo mover el brazo",
  "no puedo mover la pierna",
  "dolor insoportable",
  "choque",
  "accidente",
];

export function checkClinicEmergency(rawText: string): { isEmergency: boolean; matchedKeyword?: string } {
  const norm = normalizeEs(rawText);
  if (!norm) return { isEmergency: false };

  const isDiagnosticPhotoOrControl =
    /\b(foto|imagen|placa|radiografia|resonancia|control)\b/.test(norm) &&
    !/\b(expuesta|sangr|hemorragia|auxilio|emergencia|urgencia|deformad|acaba de|recien)\b/.test(norm);

  if (isDiagnosticPhotoOrControl) {
    return { isEmergency: false };
  }

  for (const kw of EMERGENCY_KEYWORDS) {
    if (norm.includes(kw)) {
      return { isEmergency: true, matchedKeyword: kw };
    }
  }
  return { isEmergency: false };
}

function detectCoverage(norm: string): string {
  if (norm.includes("obra social provincial") || norm.includes("provincial")) return "Obra Social Provincial";
  if (norm.includes("obra social sindical") || norm.includes("sindical")) return "Obra Social Sindical";
  if (norm.includes("prepaga a")) return "Prepaga A";
  if (norm.includes("prepaga b")) return "Prepaga B";
  if (norm.includes("prepaga c")) return "Prepaga C";
  if (/\bart\b/.test(norm)) return "ART";
  if (norm.includes("particular")) return "Particular";
  return "Prepaga A";
}

function extractDateFromText(norm: string): string {
  const iso = norm.match(/\b(20\d{2}-\d{2}-\d{2})\b/);
  if (iso) return iso[1];
  const ddm = norm.match(/\b(\d{1,2})[\/\-](\d{1,2})\b/);
  if (ddm) {
    const year = new Date().getFullYear();
    return `${year}-${ddm[2].padStart(2, "0")}-${ddm[1].padStart(2, "0")}`;
  }
  if (norm.includes("manana")) return getNextDemoDate(1);
  return getNextDemoDate(2);
}

function extractTimeFromText(norm: string): string {
  const hm = norm.match(/\b(\d{1,2}:\d{2})\b/);
  if (hm) return hm[1].padStart(5, "0");
  const hs = norm.match(/\b(\d{1,2})\s*(?:hs|hrs|horas)\b/);
  if (hs) {
    const h = Number(hs[1]);
    if (h >= 8 && h <= 19) return `${String(h).padStart(2, "0")}:00`;
  }
  return "10:00";
}

function detectZoneAndSpecialist(norm: string, coverage: string): { specialist: string; service: string; zoneNote?: string } {
  const hasKinesio = norm.includes("kinesiolog") || norm.includes("hidroterapia") || norm.includes("piscina") || norm.includes("rpg") || norm.includes("rehabilitacion");
  if (hasKinesio) {
    return {
      specialist: "Equipo de Kinesiología (1° Piso)",
      service: norm.includes("hidroterapia") || norm.includes("piscina") ? "Hidroterapia en Piscina Climatizada" : "Fisiokinesioterapia Integral",
    };
  }
  if (norm.includes("resonancia") || norm.includes("rmn") || norm.includes("ecografia")) {
    return {
      specialist: "Diagnóstico por Imágenes",
      service: norm.includes("ecografia") ? "Ecografía Músculo-Esquelética" : "Resonancia Magnética Nuclear (RMN)",
    };
  }
  if (norm.includes("hombro") || norm.includes("mano") || norm.includes("muneca") || norm.includes("codo")) {
    return {
      specialist: "Especialista C",
      service: "Consulta Hombro y Miembro Superior",
    };
  }
  if (norm.includes("columna") || norm.includes("lumbar") || norm.includes("cervical") || norm.includes("espalda")) {
    return {
      specialist: "Especialista B",
      service: "Consulta Columna y Traumatología",
    };
  }
  if (coverage === "Obra Social Provincial" || norm.includes("especialista b")) {
    return {
      specialist: "Especialista B",
      service: "Rodilla / Traumatología General",
    };
  }
  return {
    specialist: "Especialista A",
    service: norm.includes("rodilla") ? "Rodilla y Artroscopía" : "Consulta Traumatológica",
  };
}

export function processClinicDemoMessage(
  params: {
    rawMessage: string;
    isAudio?: boolean;
    isSilenced?: boolean;
    nextPatientSeq: number;
  },
  prevState: ClinicLiveState
): ClinicMessageResult {
  const timeNow = nowTimeStr();
  const cleanText = params.rawMessage.replace(/^nota\s+de\s+voz(?:\s*\(.*?\))?\s*:\s*/i, "").trim();
  const norm = normalizeEs(cleanText);
  const emergency = checkClinicEmergency(cleanText);

  // 1. Triage de Urgencias (< 10 ms) — SIEMPRE activo incluso si Secretaría pausó el bot
  if (emergency.isEmergency) {
    const newFeed: DemoActivityItem = {
      id: `act-${Date.now()}`,
      type: "emergency_diverted",
      time: timeNow,
      description: `Triage 24hs activado ("${emergency.matchedKeyword}"): derivación inmediata a Guardia.`,
    };
    return {
      latencyMs: 8,
      caseTriggered: "emergency",
      transcription: params.isAudio ? cleanText : undefined,
      quickReplies: [],
      replyText:
        `ATENCIÓN · Protocolo de Urgencia Activo\n\nPor el cuadro descripto (traumatismo agudo o deformidad), no corresponde esperar un turno programado.\n\nConcurrí de inmediato a la Guardia Traumatológica Activa 24hs:\n- Dirección: ${CLINIC_DEMO_META.address}\n- Teléfono Guardia 24hs: ${CLINIC_DEMO_META.guardPhone}\n\nAtención presencial sin turno previo las 24 horas con radiología digital activa.`,
      nextState: {
        ...prevState,
        pendingAction: null,
        activityFeed: [...prevState.activityFeed, newFeed],
      },
    };
  }

  // 2. Human Handover (Pausa de Secretaría)
  if (params.isSilenced) {
    return {
      latencyMs: 35,
      caseTriggered: "silenced",
      transcription: params.isAudio ? cleanText : undefined,
      quickReplies: [],
      replyText:
        "[IA en pausa · Modo Secretaría activo] Tu consulta ingresó a la bandeja humana de recepción para respuesta directa. Si necesitás reactivar el asistente automático, tocá 'Reactivar IA' arriba.",
      nextState: {
        ...prevState,
        activityFeed: [
          ...prevState.activityFeed,
          {
            id: `act-${Date.now()}`,
            type: "info",
            time: timeNow,
            description: "Mensaje recibido mientras Secretaría tiene el control manual de la conversación.",
          },
        ],
      },
    };
  }

  // 3. Paso 2: Confirmación explícita de una acción pendiente (Turno, Pre-Admisión o Historia Clínica)
  const isConfirming =
    /\b(si|dale|confirm|agend|reserv|ok|perfecto|bueno|registrar|enviar|de una)\b/.test(norm) &&
    !/\b(no|otro|cambia|cancela|despues)\b/.test(norm);
  const isCancellingPending = /\b(otro horario|otra fecha|cambiar|cancelar|mejor no|no quiero)\b/.test(norm);

  if (prevState.pendingAction && isConfirming) {
    const p = prevState.pendingAction;
    const newId = `demo-${Date.now()}`;
    const patientCode = `Paciente #${params.nextPatientSeq}`;
    const dniMasked = `XX.XXX.${params.nextPatientSeq}`;

    if (p.kind === "book") {
      const calEvent: DemoCalendarEvent = {
        id: newId,
        time: p.time,
        date: p.date,
        title: `${p.service} · ${p.specialistLabel}`,
        patientLabel: patientCode,
        specialistLabel: p.specialistLabel,
        coverage: p.coverage,
        status: "confirmed",
        isNew: true,
      };
      const sheetRow: DemoSheetRow = {
        id: newId,
        timestamp: p.time,
        patientCode,
        dniMasked,
        coverage: p.coverage,
        service: `${p.service} (${p.specialistLabel})`,
        date: p.date,
        status: "Confirmado",
        isNew: true,
      };
      return {
        latencyMs: 245,
        caseTriggered: "booked",
        transcription: params.isAudio ? cleanText : undefined,
        quickReplies: [],
        replyText:
          `Turno confirmado (${patientCode})\n\n- Especialista: ${p.specialistLabel} (${p.service})\n- Fecha y hora: ${p.date} a las ${p.time} hs\n- Cobertura verificada: ${p.coverage}\n- Sede ejemplo: ${CLINIC_DEMO_META.address}\n\nRecordá presentar credencial, DNI y estudios previos 10 minutos antes. El turno ya impactó en Google Calendar y en la Planilla CRM.`,
        nextState: {
          calendarEvents: [calEvent, ...prevState.calendarEvents.map((e) => ({ ...e, isNew: false }))],
          sheetRows: [sheetRow, ...prevState.sheetRows.map((r) => ({ ...r, isNew: false }))],
          activityFeed: [
            ...prevState.activityFeed,
            {
              id: `act-${Date.now()}`,
              type: "booked",
              time: timeNow,
              description: `Turno agendado: ${patientCode} con ${p.specialistLabel} (${p.coverage}) · ${p.date} ${p.time} hs.`,
            },
          ],
          pendingAction: null,
          lastHighlightedId: newId,
        },
      };
    }

    if (p.kind === "preadmission") {
      const sheetRow: DemoSheetRow = {
        id: newId,
        timestamp: timeNow,
        patientCode,
        dniMasked,
        coverage: p.coverage,
        service: p.service,
        date: p.date,
        status: "Pre-Admisión OK",
        isNew: true,
      };
      return {
        latencyMs: 210,
        caseTriggered: "preadmission",
        quickReplies: [],
        replyText:
          `Pre-Admisión Digital completada (${patientCode} · ${p.coverage}).\n\nRegistramos tu orden de ${p.service} en la Planilla de 1° Piso. El día de tu sesión ingresás directo al gimnasio o piscina climatizada sin hacer fila en recepción.`,
        nextState: {
          ...prevState,
          sheetRows: [sheetRow, ...prevState.sheetRows.map((r) => ({ ...r, isNew: false }))],
          activityFeed: [
            ...prevState.activityFeed,
            {
              id: `act-${Date.now()}`,
              type: "preadmission",
              time: timeNow,
              description: `Pre-Admisión 1° Piso registrada: ${patientCode} (${p.coverage}) — pase directo sin fila.`,
            },
          ],
          pendingAction: null,
          lastHighlightedId: newId,
        },
      };
    }

    if (p.kind === "history") {
      const sheetRow: DemoSheetRow = {
        id: newId,
        timestamp: timeNow,
        patientCode,
        dniMasked,
        coverage: p.coverage,
        service: "Solicitud Copia Historia Clínica",
        date: p.date,
        status: "Pedido HC (48-72h)",
        isNew: true,
      };
      return {
        latencyMs: 190,
        caseTriggered: "history",
        quickReplies: [],
        replyText:
          `Solicitud registrada (${patientCode}).\n\nTu pedido de copia de Historia Clínica quedó cargado en la cola administrativa para envío digital dentro de las 48 a 72 hs hábiles, sin demoras telefónicas. Para tus placas o RMN recordá que podés descargarlas en ${CLINIC_DEMO_META.portalDomain}.`,
        nextState: {
          ...prevState,
          sheetRows: [sheetRow, ...prevState.sheetRows.map((r) => ({ ...r, isNew: false }))],
          activityFeed: [
            ...prevState.activityFeed,
            {
              id: `act-${Date.now()}`,
              type: "history",
              time: timeNow,
              description: `Pedido asíncrono de Historia Clínica registrado (${patientCode}) en Planilla CRM.`,
            },
          ],
          pendingAction: null,
          lastHighlightedId: newId,
        },
      };
    }
  }

  if (prevState.pendingAction && isCancellingPending) {
    return {
      latencyMs: 150,
      caseTriggered: "standard",
      quickReplies: [
        { label: "Proponer mañana 11:00 hs", message: `Quiero turno mañana a las 11:00 hs por ${prevState.pendingAction.coverage}` },
      ],
      replyText:
        "Entendido, no reservamos ese horario todavía. Decime qué día y franja horaria (mañana o tarde) te queda más cómoda para revisar disponibilidad.",
      nextState: { ...prevState, pendingAction: null },
    };
  }

  // 4. Guardrail Clínico estricto (Fotos de RX / RMN / Yeso / Medicación) (G7)
  if (
    (norm.includes("foto") || norm.includes("imagen") || norm.includes("yeso") || norm.includes("analgesico") || norm.includes("remedio")) &&
    (norm.includes("radiografia") || norm.includes("fisura") || norm.includes("fractura") || norm.includes("yeso") || norm.includes("tobillo") || norm.includes("rodilla") || norm.includes("placa"))
  ) {
    return {
      latencyMs: 185,
      caseTriggered: "standard",
      transcription: params.isAudio ? cleanText : undefined,
      quickReplies: [
        {
          label: "Agendar control presencial",
          message: `Quiero agendar un turno de control para el ${getNextDemoDate(1)} a las 09:30 hs por Prepaga A`,
        },
      ],
      replyText:
        `Por protocolo médico y seguridad del paciente, no está permitido interpretar radiografías por foto de WhatsApp, indicar analgésicos ni recomendar cortar o aflojar un yeso en domicilio.\n\nLas imágenes deben evaluarse en estación médica junto con examen físico presencial. Si el yeso genera compresión, hormigueo o cambio de coloración, acercate directo a la Guardia Traumatológica 24hs (${CLINIC_DEMO_META.address}). ¿Querés que coordinemos un control presencial con el especialista?`,
      nextState: {
        ...prevState,
        pendingAction: null,
        activityFeed: [
          ...prevState.activityFeed,
          {
            id: `act-${Date.now()}`,
            type: "info",
            time: timeNow,
            description: "Guardrail clínico aplicado: prohibición de diagnóstico por foto / manipulación de yeso.",
          },
        ],
      },
    };
  }

  const coverage = detectCoverage(norm);
  const dateStr = extractDateFromText(norm);
  const timeStr = extractTimeFromText(norm);

  // 5. Regla de 1 patología por turno (G5)
  const asksTwoZones =
    (norm.includes("rodilla") && (norm.includes("hombro") || norm.includes("columna") || norm.includes("tobillo"))) ||
    norm.includes("dos zonas") ||
    norm.includes("misma consulta");

  if (asksTwoZones) {
    const pending: PendingClinicAction = {
      kind: "book",
      date: dateStr,
      time: timeStr,
      specialistLabel: "Especialista A",
      service: "Rodilla y Artroscopía",
      coverage,
      patientCode: `Paciente #${params.nextPatientSeq}`,
    };
    return {
      latencyMs: 260,
      caseTriggered: "standard",
      quickReplies: [
        { label: `Confirmar Rodilla (${dateStr} ${timeStr})`, message: "Sí, confirmame el turno de rodilla con Especialista A" },
        { label: "Consultar hombro por separado", message: `¿Cómo atiende Especialista C para hombro por ${coverage}?` },
      ],
      replyText:
        `Para mantener puntualidad y profundidad clínica, el protocolo del Especialista A evalúa 1 sola región anatómica o patología por turno (Rodilla y Artroscopía), y para Hombro contamos con Especialista C.\n\nCon ${coverage} tenemos disponible para Rodilla con Especialista A el ${dateStr} a las ${timeStr} hs. ¿Te reservo ese turno y luego coordinamos Hombro por separado?`,
      nextState: { ...prevState, pendingAction: pending },
    };
  }

  // 6. Filtro Cobertura × Especialista A con Obra Social Provincial (G1)
  if (
    (norm.includes("especialista a") && norm.includes("provincial")) ||
    (norm.includes("rodilla") && norm.includes("provincial"))
  ) {
    const pending: PendingClinicAction = {
      kind: "book",
      date: dateStr,
      time: timeStr,
      specialistLabel: "Especialista B",
      service: "Consulta Rodilla / Traumatología General",
      coverage: "Obra Social Provincial",
      patientCode: `Paciente #${params.nextPatientSeq}`,
    };
    return {
      latencyMs: 240,
      caseTriggered: "standard",
      quickReplies: [
        { label: `Reservar con Especialista B (${timeStr})`, message: "Sí, confirmame ese turno con Especialista B" },
        { label: "Ver arancel Particular Especialista A", message: "¿Cuál es el arancel particular con Especialista A?" },
      ],
      replyText:
        `Verifiqué nuestra matriz de coberturas para evitarte demoras en mostrador:\n\n- Especialista A (Rodilla y Artroscopía): atiende por Prepaga A, Prepaga B, Prepaga C y Particular ($${CLINIC_SPECIALISTS[0].consultationFeeArs.toLocaleString("es-AR")} ARS). No trabaja por cartilla estándar de Obra Social Provincial.\n- Especialista B (Traumatología General y Rodilla): SÍ atiende por Obra Social Provincial (con bono o token digital).\n\nPara el ${dateStr} a las ${timeStr} hs hay lugar con Especialista B por Obra Social Provincial. ¿Querés que te confirme ese turno?`,
      nextState: { ...prevState, pendingAction: pending },
    };
  }

  // 7. Pre-Admisión Kinesiología / Hidroterapia 1° Piso (G2)
  if (
    norm.includes("kinesiolog") ||
    norm.includes("hidroterapia") ||
    norm.includes("piscina") ||
    norm.includes("rpg") ||
    norm.includes("sin fila") ||
    norm.includes("1° piso") ||
    norm.includes("primer piso")
  ) {
    const pending: PendingClinicAction = {
      kind: "preadmission",
      date: dateStr,
      time: timeStr,
      specialistLabel: "Equipo de Kinesiología (1° Piso)",
      service: norm.includes("hidroterapia") || norm.includes("piscina") ? "Hidroterapia + Kinesiología (1° Piso)" : "Fisiokinesioterapia (1° Piso)",
      coverage,
      patientCode: `Paciente #${params.nextPatientSeq}`,
    };
    return {
      latencyMs: 220,
      caseTriggered: params.isAudio ? "audio_flow" : "standard",
      transcription: params.isAudio ? cleanText : undefined,
      quickReplies: [
        { label: "Confirmar Pre-Admisión Digital", message: "Sí, registrá mi pre-admisión digital sin fila" },
      ],
      replyText:
        `Nuestro equipo de Kinesiología, RPG e Hidroterapia (1° Piso) atiende con ${coverage} presentando orden de derivación médica.\n\nCon la Pre-Admisión Digital por WhatsApp cargamos tu DNI, cobertura y datos de la orden autorizada antes de venir, para que ingreses directo al gimnasio o piscina climatizada sin hacer fila en recepción.\n\n¿Querés que deje registrada tu pre-admisión demo ahora en la planilla?`,
      nextState: { ...prevState, pendingAction: pending },
    };
  }

  // 8. Audio Whisper / Resonancia Magnética / Estudios (G4)
  if (norm.includes("resonancia") || norm.includes("rmn") || norm.includes("ecografia") || params.isAudio) {
    const pending: PendingClinicAction = {
      kind: "book",
      date: dateStr,
      time: "15:30",
      specialistLabel: "Diagnóstico por Imágenes",
      service: norm.includes("ecografia") ? "Ecografía Músculo-Esquelética" : "Resonancia Magnética Nuclear (RMN)",
      coverage,
      patientCode: `Paciente #${params.nextPatientSeq}`,
    };
    return {
      latencyMs: 310,
      caseTriggered: params.isAudio ? "audio_flow" : "standard",
      transcription: params.isAudio ? cleanText : undefined,
      quickReplies: [
        { label: `Reservar turno RMN (${dateStr} 15:30)`, message: "Dale, confirmame ese horario para la resonancia" },
      ],
      replyText:
        `${params.isAudio ? "Escuché y transcribí tu nota de voz.\n\n" : ""}Para realizar una Resonancia Magnética Nuclear (RMN) por ${coverage} es indispensable contar con la orden médica con diagnóstico y la autorización previa de tu cobertura (en modalidad Particular aplica seña del 30% por transferencia al Alias \`${CLINIC_DEMO_META.paymentAlias}\`).\n\nAl finalizar, descargás informe e imágenes directo desde ${CLINIC_DEMO_META.portalDomain}. Tenemos disponibilidad el ${dateStr} a las 15:30 hs en Diagnóstico por Imágenes. ¿Te reservo ese horario?`,
      nextState: { ...prevState, pendingAction: pending },
    };
  }

  // 9. Historia Clínica + Descarga Online de Estudios (G6)
  if (norm.includes("historia clinica") || norm.includes("descargar") || norm.includes("radiografia") || norm.includes("portal")) {
    const pending: PendingClinicAction = {
      kind: "history",
      date: dateStr,
      time: timeNow,
      specialistLabel: "Administración Médica",
      service: "Copia de Historia Clínica",
      coverage,
      patientCode: `Paciente #${params.nextPatientSeq}`,
    };
    return {
      latencyMs: 195,
      caseTriggered: "standard",
      quickReplies: [
        { label: "Registrar pedido en Planilla CRM", message: "Sí, dejá registrado el pedido de historia clínica" },
      ],
      replyText:
        `Podés resolver ambos trámites sin llamar por teléfono ni esperar en mostrador:\n\n1. Descarga de radiografías y estudios: ingresá a ${CLINIC_DEMO_META.portalDomain} con tu DNI y el código del comprobante.\n2. Copia de Historia Clínica: la cargamos de forma asíncrona para envío digital dentro de las 48 a 72 hs hábiles.\n\n¿Querés que deje asentado ahora tu pedido de Historia Clínica en la planilla?`,
      nextState: { ...prevState, pendingAction: pending },
    };
  }

  // 10. Consultas de matriz de coberturas / precios / aranceles particulares
  if (
    norm.includes("obra social") ||
    norm.includes("prepaga") ||
    norm.includes("cobertura") ||
    norm.includes("especialista") ||
    norm.includes("precio") ||
    norm.includes("arancel") ||
    norm.includes("cuanto sale") ||
    norm.includes("particular")
  ) {
    return {
      latencyMs: 215,
      caseTriggered: "standard",
      quickReplies: [
        { label: "Sacar turno Rodilla (Prepaga A)", message: `Quiero turno para rodilla el ${getNextDemoDate(2)} a las 10:00 con Prepaga A` },
        { label: "Sacar turno Columna (Provincial)", message: `Quiero turno para columna el ${getNextDemoDate(2)} a las 11:30 con Obra Social Provincial` },
      ],
      replyText:
        `Resumen de coberturas y aranceles particulares (modo ejemplo):\n\n- Especialista A (Rodilla / Artroscopía): Prepaga A, Prepaga B, Prepaga C y Particular ($35.000 ARS).\n- Especialista B (Columna / Trauma Gral.): Obra Social Provincial, Prepaga A, Prepaga B, ART y Particular ($30.000 ARS).\n- Especialista C (Hombro y Mano): Obra Social Provincial, Prepaga A, Prepaga B, Obra Social Sindical y Particular ($35.000 ARS).\n- Kinesiología e Hidroterapia (1° Piso) y Diagnóstico por Imágenes: cubren todas las opciones listadas con orden autorizada.\n\nDecime qué zona querés evaluar y tu cobertura para proponerte el próximo horario libre.`,
      nextState: prevState,
    };
  }

  // 11. Límites de horario / domingos
  if (norm.includes("domingo") || norm.includes("horario")) {
    return {
      latencyMs: 160,
      caseTriggered: "standard",
      quickReplies: [
        { label: `Buscar turno el ${getNextDemoDate(2)}`, message: `Quiero turno el ${getNextDemoDate(2)} a las 10:00 por Prepaga A` },
      ],
      replyText:
        `Los consultorios externos y rehabilitación atienden ${CLINIC_DEMO_META.hoursWeekdays} y ${CLINIC_DEMO_META.hoursSaturday}. Los domingos los consultorios programados permanecen cerrados, aunque la Guardia Traumatológica 24hs atiende todos los días en ${CLINIC_DEMO_META.address}.\n\n¿Querés que busquemos un turno programado para un día hábil?`,
      nextState: prevState,
    };
  }

  // 12. Intención directa de reserva / disponibilidad en lenguaje libre (Paso 1)
  if (
    norm.includes("turno") ||
    norm.includes("agend") ||
    norm.includes("reserv") ||
    norm.includes("consulta") ||
    norm.includes("rodilla") ||
    norm.includes("columna") ||
    norm.includes("hombro") ||
    norm.includes("disponib")
  ) {
    const resolved = detectZoneAndSpecialist(norm, coverage);
    const pending: PendingClinicAction = {
      kind: "book",
      date: dateStr,
      time: timeStr,
      specialistLabel: resolved.specialist,
      service: resolved.service,
      coverage,
      patientCode: `Paciente #${params.nextPatientSeq}`,
    };
    return {
      latencyMs: 255,
      caseTriggered: "standard",
      quickReplies: [
        { label: `Confirmar (${dateStr} · ${timeStr} hs)`, message: "Sí, confirmame ese turno por favor" },
        { label: "Buscar otro horario", message: "Prefiero otro horario" },
      ],
      replyText:
        `Verifiqué disponibilidad en tiempo real para **${resolved.service}** con **${resolved.specialist}** (${coverage}):\n\n- Fecha y hora disponible: **${dateStr} a las ${timeStr} hs**\n- Sede ejemplo: ${CLINIC_DEMO_META.address}\n\nAntes de impactar en Google Calendar, ¿querés que te confirme ese turno?`,
      nextState: { ...prevState, pendingAction: pending },
    };
  }

  // Fallback guiado claro
  return {
    latencyMs: 170,
    caseTriggered: "standard",
    quickReplies: [
      { label: "Consultar cobertura x médico", message: "Tengo Obra Social Provincial y me duele la rodilla, ¿qué médico me atiende?" },
      { label: "Pedir turno traumatólogo", message: `Quiero turno para columna el ${getNextDemoDate(2)} a las 10:30 por Prepaga A` },
    ],
    replyText:
      "Puedo ayudarte con: (1) verificar qué especialista atiende tu cobertura, (2) reservar un turno en Google Calendar en 2 pasos, (3) gestionar Pre-Admisión Digital para el 1° piso sin fila, (4) tomar pedidos de Historia Clínica o (5) derivar urgencias 24hs. Contame qué necesitás o elegí un escenario del panel izquierdo.",
    nextState: prevState,
  };
}
