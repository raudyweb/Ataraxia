import type { Lang } from "@/i18n";

/**
 * Horario de Ataraxia: ÚNICO sitio donde se cambia.
 * Lo usan la sección Horario (en los 2 idiomas) y los datos para Google.
 *
 * Días: 1 = lunes … 6 = sábado, 7 = domingo. Horas en formato 24 h "HH:MM".
 * Un día puede tener varios tramos (mañana y tarde). Los días que no aparecen están cerrados.
 *
 * TODO: confirmar con Graciela. Este es el horario de su web actual (lunes cerrado),
 * pero Cylex dice que el lunes abre y Fresha da otro horario.
 */
export const HOURS: { days: number[]; open: string; close: string }[] = [
  { days: [2, 4], open: "09:30", close: "13:30" },
  { days: [2, 3, 4, 5], open: "16:00", close: "20:00" },
];

const DAY_NAMES: Record<Lang, string[]> = {
  es: ["", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"],
  ca: ["", "Dilluns", "Dimarts", "Dimecres", "Dijous", "Divendres", "Dissabte", "Diumenge"],
};

const CLOSED: Record<Lang, string> = { es: "Cerrado", ca: "Tancat" };

const fmt = (hhmm: string) => {
  const [h, m] = hhmm.split(":");
  return `${Number(h)}:${m}`;
};

/** Una fila por día: { day: "Martes", text: "9:30–13:30 · 16:00–20:00" }. */
export const weekRows = (lang: Lang) =>
  [1, 2, 3, 4, 5, 6, 7].map((d) => {
    const slots = HOURS.filter((h) => h.days.includes(d)).sort((a, b) => a.open.localeCompare(b.open));
    return {
      day: DAY_NAMES[lang][d],
      text: slots.length ? slots.map((s) => `${fmt(s.open)}–${fmt(s.close)}`).join(" · ") : CLOSED[lang],
      closed: slots.length === 0,
    };
  });

/* ---------- Datos para Google (schema.org) ---------- */

const SCHEMA_DAYS = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const openingHoursSchema = () =>
  HOURS.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days.map((d) => SCHEMA_DAYS[d]),
    opens: h.open,
    closes: h.close,
  }));
