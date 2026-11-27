import type { Lang } from "@/i18n";

/**
 * Agenda de retiros, formaciones y talleres. Se actualiza aquí cada vez que hay fechas nuevas.
 *
 * TODO (Graciela): fechas, lugar/horario y precio de cada uno.
 * - date: "AAAA-MM-DD" (primer día). Vacío = la tarjeta muestra "Próximamente".
 * - Cuando la fecha ya ha pasado, la tarjeta deja de mostrarse sola.
 */
export type Taller = {
  id: string;
  title: Record<Lang, string>;
  /** Línea de detalles: "Sábado y domingo · Sant Boi · 120 €". */
  details: Record<Lang, string>;
  date: string;
};

export const TALLERES: Taller[] = [
  {
    id: "retiro-presencia",
    title: { es: "Retiro Presencia", ca: "Recés Presència" },
    details: { es: "", ca: "" },
    date: "",
  },
  {
    id: "reiki-nivel-1",
    title: { es: "Formación en Reiki Usui · Nivel 1", ca: "Formació en Reiki Usui · Nivell 1" },
    details: { es: "", ca: "" },
    date: "",
  },
];
