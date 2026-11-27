import type { Lang } from "@/i18n";

/**
 * Salas que se alquilan a otros profesionales.
 * Datos de la web actual de Ataraxia (vía directorios).
 *
 * TODO (Graciela): precio por hora (o por jornada) y fotos reales de cada sala
 * (ponerlas en public/img/ y el nombre del archivo en `photo`).
 */
export type Sala = {
  id: string;
  name: Record<Lang, string>;
  text: Record<Lang, string>;
  price: Record<Lang, string>;
  photo: string;
};

export const SALAS: Sala[] = [
  {
    id: "grande",
    name: { es: "Sala grande · 40 m²", ca: "Sala gran · 40 m²" },
    text: {
      es: "Aire acondicionado y calefacción, luz regulable, altavoces, agua fría y caliente y baño. Cojines, esterillas, mantas, sillas y antifaces incluidos.",
      ca: "Aire condicionat i calefacció, llum regulable, altaveus, aigua freda i calenta i bany. Coixins, màrfegues, mantes, cadires i antifaços inclosos.",
    },
    price: { es: "", ca: "" },
    photo: "",
  },
  {
    id: "luz-natural",
    name: { es: "Sala de luz natural · 30 m²", ca: "Sala de llum natural · 30 m²" },
    text: {
      es: "El mismo equipamiento en una sala más íntima, con luz de día. Ideal para grupos pequeños y sesiones individuales.",
      ca: "El mateix equipament en una sala més íntima, amb llum de dia. Ideal per a grups petits i sessions individuals.",
    },
    price: { es: "", ca: "" },
    photo: "",
  },
];
