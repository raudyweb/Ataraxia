import type { Lang } from "@/i18n";

/**
 * Terapias que se muestran en la portada, en el orden en que aparecen.
 *
 * TODO (Graciela): duración y precio de cada una. Mientras estén vacíos, la tarjeta no los muestra.
 * Ejemplo: duration: "60 min", price: "45 €" (o "desde 40 €").
 *
 * ⚠️ Textos de bienestar: no prometer curar dolencias ni resultados (RD 1907/1996).
 */
export type Terapia = {
  id: string;
  name: Record<Lang, string>;
  /** Cómo se nombra en el mensaje de WhatsApp: "Hola, quiero pedir cita para …". */
  short: Record<Lang, string>;
  text: Record<Lang, string>;
  duration: string;
  price: string;
};

export const TERAPIAS: Terapia[] = [
  {
    id: "masajes",
    name: { es: "Masajes", ca: "Massatges" },
    short: { es: "un masaje", ca: "un massatge" },
    text: {
      es: "Relajante, descontracturante o energético. Una hora para soltar tensión y salir con el cuerpo más ligero.",
      ca: "Relaxant, descontracturant o energètic. Una hora per deixar anar la tensió i sortir amb el cos més lleuger.",
    },
    duration: "",
    price: "",
  },
  {
    id: "reiki",
    name: { es: "Reiki Usui", ca: "Reiki Usui" },
    short: { es: "reiki", ca: "reiki" },
    text: {
      es: "Imposición de manos en un espacio en silencio para relajarte en profundidad y recuperar la calma.",
      ca: "Imposició de mans en un espai en silenci per relaxar-te a fons i recuperar la calma.",
    },
    duration: "",
    price: "",
  },
  {
    id: "flores-bach",
    name: { es: "Flores de Bach", ca: "Flors de Bach" },
    short: { es: "flores de Bach", ca: "flors de Bach" },
    text: {
      es: "Hablamos de cómo te sientes ahora y preparamos contigo tu fórmula de esencias florales.",
      ca: "Parlem de com et sents ara i preparem amb tu la teva fórmula d'essències florals.",
    },
    duration: "",
    price: "",
  },
  {
    id: "sonoterapia",
    name: { es: "Sonoterapia", ca: "Sonoteràpia" },
    short: { es: "sonoterapia", ca: "sonoteràpia" },
    text: {
      es: "Cuencos y vibración sonora que acompañan una relajación profunda, tumbado y bien abrigado.",
      ca: "Bols i vibració sonora que acompanyen una relaxació profunda, estirat i ben abrigat.",
    },
    duration: "",
    price: "",
  },
  {
    id: "reflexologia",
    name: { es: "Reflexología podal", ca: "Reflexologia podal" },
    short: { es: "reflexología", ca: "reflexologia" },
    text: {
      es: "Masaje en puntos concretos del pie para relajar todo el cuerpo de forma suave.",
      ca: "Massatge en punts concrets del peu per relaxar tot el cos de manera suau.",
    },
    duration: "",
    price: "",
  },
  {
    id: "acompanamiento",
    name: { es: "Acompañamiento emocional", ca: "Acompanyament emocional" },
    short: { es: "acompañamiento emocional", ca: "acompanyament emocional" },
    text: {
      es: "Sesiones con PNL para ordenar lo que sientes y encontrar tus propios recursos.",
      ca: "Sessions amb PNL per ordenar el que sents i trobar els teus propis recursos.",
    },
    duration: "",
    price: "",
  },
];
