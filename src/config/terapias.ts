import type { Lang } from "@/i18n";
import { FOTOS_DETALLE } from "./fotos";

/**
 * Terapias de Ataraxia, agrupadas por página: "masajes" y "holisticas".
 *
 * TODO (Graciela): confirmar la lista, duración y precio de cada una. Mientras estén vacíos, no se muestran.
 * Ejemplo: duration: "60 min", price: "45 €" (o "desde 40 €").
 *
 * ⚠️ Textos de bienestar: no prometer curar dolencias ni resultados (RD 1907/1996).
 */
export type Terapia = {
  id: string;
  group: "masajes" | "holisticas";
  name: Record<Lang, string>;
  /** Cómo se nombra en el mensaje de WhatsApp: "Hola, quiero pedir cita para …". */
  short: Record<Lang, string>;
  text: Record<Lang, string>;
  /** Para quién es: una frase corta que ayuda a elegir. */
  forWho: Record<Lang, string>;
  photo: string;
  duration: string;
  price: string;
};

export const TERAPIAS: Terapia[] = [
  {
    id: "masaje-relajante",
    group: "masajes",
    name: { es: "Masaje relajante", ca: "Massatge relaxant" },
    short: { es: "un masaje relajante", ca: "un massatge relaxant" },
    text: {
      es: "Movimientos lentos y envolventes con aceite templado. Una hora para bajar el ritmo, respirar hondo y soltar la tensión del día.",
      ca: "Moviments lents i envolupants amb oli tebi. Una hora per baixar el ritme, respirar fondo i deixar anar la tensió del dia.",
    },
    forWho: { es: "Si necesitas desconectar y descansar.", ca: "Si necessites desconnectar i descansar." },
    photo: FOTOS_DETALLE.relajante,
    duration: "",
    price: "",
  },
  {
    id: "masaje-descontracturante",
    group: "masajes",
    name: { es: "Masaje descontracturante", ca: "Massatge descontracturant" },
    short: { es: "un masaje descontracturante", ca: "un massatge descontracturant" },
    text: {
      es: "Un masaje más profundo en espalda, cuello y hombros, para las zonas que más se cargan con el estrés y las horas sentado.",
      ca: "Un massatge més profund a l'esquena, el coll i les espatlles, per a les zones que més es carreguen amb l'estrès i les hores assegut.",
    },
    forWho: { es: "Si notas el cuerpo cargado o rígido.", ca: "Si notes el cos carregat o rígid." },
    photo: FOTOS_DETALLE.descontracturante,
    duration: "",
    price: "",
  },
  {
    id: "masaje-energetico",
    group: "masajes",
    name: { es: "Masaje energético y zen", ca: "Massatge energètic i zen" },
    short: { es: "un masaje energético", ca: "un massatge energètic" },
    text: {
      es: "La especialidad de Graciela: un masaje consciente que combina contacto, presión suave y silencio para que cuerpo y mente se calmen a la vez.",
      ca: "L'especialitat de la Graciela: un massatge conscient que combina contacte, pressió suau i silenci perquè cos i ment es calmin alhora.",
    },
    forWho: { es: "Si buscas algo más que relajar músculos.", ca: "Si busques alguna cosa més que relaxar músculs." },
    photo: FOTOS_DETALLE.energetico,
    duration: "",
    price: "",
  },
  {
    id: "reflexologia",
    group: "masajes",
    name: { es: "Reflexología podal", ca: "Reflexologia podal" },
    short: { es: "reflexología podal", ca: "reflexologia podal" },
    text: {
      es: "Masaje en puntos concretos del pie para relajar todo el cuerpo de forma suave, sin necesidad de desvestirse.",
      ca: "Massatge en punts concrets del peu per relaxar tot el cos de manera suau, sense necessitat de despullar-se.",
    },
    forWho: { es: "Si quieres una primera experiencia suave.", ca: "Si vols una primera experiència suau." },
    photo: FOTOS_DETALLE.reflexologia,
    duration: "",
    price: "",
  },
  {
    id: "reiki",
    group: "holisticas",
    name: { es: "Reiki Usui", ca: "Reiki Usui" },
    short: { es: "reiki", ca: "reiki" },
    text: {
      es: "Te tumbas vestido en la camilla y la terapeuta coloca las manos sobre distintas zonas del cuerpo. Una sesión en silencio para relajarte en profundidad.",
      ca: "T'estires vestit a la llitera i la terapeuta col·loca les mans sobre diferents zones del cos. Una sessió en silenci per relaxar-te a fons.",
    },
    forWho: { es: "Si te cuesta parar la mente.", ca: "Si et costa aturar la ment." },
    photo: FOTOS_DETALLE.reiki,
    duration: "",
    price: "",
  },
  {
    id: "sonoterapia",
    group: "holisticas",
    name: { es: "Sonoterapia", ca: "Sonoteràpia" },
    short: { es: "sonoterapia", ca: "sonoteràpia" },
    text: {
      es: "Cuencos tibetanos y vibración sonora alrededor de ti, tumbado y bien abrigado. El sonido acompaña una relajación muy profunda.",
      ca: "Bols tibetans i vibració sonora al teu voltant, estirat i ben abrigat. El so acompanya una relaxació molt profunda.",
    },
    forWho: { es: "Si quieres una experiencia diferente.", ca: "Si vols una experiència diferent." },
    photo: FOTOS_DETALLE.sonoterapia,
    duration: "",
    price: "",
  },
  {
    id: "flores-bach",
    group: "holisticas",
    name: { es: "Flores de Bach", ca: "Flors de Bach" },
    short: { es: "flores de Bach", ca: "flors de Bach" },
    text: {
      es: "Una conversación tranquila sobre cómo te sientes ahora y, con ella, preparamos contigo tu fórmula personal de esencias florales.",
      ca: "Una conversa tranquil·la sobre com et sents ara i, amb ella, preparem amb tu la teva fórmula personal d'essències florals.",
    },
    forWho: { es: "Si atraviesas una etapa de cambios.", ca: "Si travesses una etapa de canvis." },
    photo: FOTOS_DETALLE.bach,
    duration: "",
    price: "",
  },
  {
    id: "acompanamiento",
    group: "holisticas",
    name: { es: "Acompañamiento emocional", ca: "Acompanyament emocional" },
    short: { es: "acompañamiento emocional", ca: "acompanyament emocional" },
    text: {
      es: "Sesiones con herramientas de PNL para ordenar lo que sientes, mirar las cosas con perspectiva y encontrar tus propios recursos.",
      ca: "Sessions amb eines de PNL per ordenar el que sents, mirar les coses amb perspectiva i trobar els teus propis recursos.",
    },
    forWho: { es: "Si necesitas hablar y ver claro.", ca: "Si necessites parlar i veure-hi clar." },
    photo: FOTOS_DETALLE.acompanamiento,
    duration: "",
    price: "",
  },
];
