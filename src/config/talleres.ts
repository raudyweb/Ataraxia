import type { Lang } from "@/i18n";
import { FOTOS_DETALLE } from "./fotos";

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
  text: Record<Lang, string>;
  /** Línea de detalles: "Sábado y domingo · Sant Boi · 120 €". */
  details: Record<Lang, string>;
  date: string;
  photo: string;
};

export const TALLERES: Taller[] = [
  {
    id: "retiro-presencia",
    title: { es: "Retiro Presencia", ca: "Recés Presència" },
    text: {
      // TODO (Graciela): confirmar de qué va el retiro (este texto es orientativo)
      es: "Un fin de semana para bajar el ritmo en grupo: meditación, movimiento suave, sonido y tiempo en la naturaleza.",
      ca: "Un cap de setmana per baixar el ritme en grup: meditació, moviment suau, so i temps a la natura.",
    },
    details: { es: "", ca: "" },
    date: "",
    photo: FOTOS_DETALLE.presencia,
  },
  {
    id: "reiki-nivel-1",
    title: { es: "Formación en Reiki Usui · Nivel 1", ca: "Formació en Reiki Usui · Nivell 1" },
    text: {
      es: "Aprende las bases del Reiki Usui para practicarlo contigo y con los tuyos, en un grupo reducido y con práctica guiada.",
      ca: "Aprèn les bases del Reiki Usui per practicar-lo amb tu i amb els teus, en un grup reduït i amb pràctica guiada.",
    },
    details: { es: "", ca: "" },
    date: "",
    photo: FOTOS_DETALLE.formacionReiki,
  },
];
