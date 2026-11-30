/**
 * Fotos de la web: ÚNICO sitio donde se ponen.
 *
 * ⚠️ PROVISIONALES: fotos de Unsplash (licencia libre, uso comercial permitido, sin atribución obligatoria)
 * para visualizar la web mientras llegan las de Ataraxia. Se cargan desde images.unsplash.com.
 *
 * TODO (Graciela): sustituir por fotos reales del centro. Guardarlas en public/img/ en WebP
 * (≤ 200 KB; la portada hasta ~300 KB) y poner aquí la ruta, por ejemplo "/img/portada.webp".
 * Cuando ya no quede ninguna de Unsplash, quitar la frase sobre Unsplash de la política de cookies.
 * Vacío = hueco de color con "Foto pendiente".
 */
const U = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const FOTOS = {
  /** Portada a pantalla completa (horizontal). Ideal: Graciela dando una sesión. */
  portada: U("1598901986949-f593ff2a31a6"),
  /** Bloque de presentación. Ideal: detalle de una sesión en la sala. */
  presentacion: U("1600334089648-b0d9d3028eb2"),
  /** Cabecera de cada propuesta (franjas de la portada y página propia). */
  masajes: U("1741522509438-a120c0bb5e88"),
  holisticas: U("1579291465628-98115e927a42"),
  retiros: U("1687875495230-96dfea96d9da"),
  /** Retrato de Graciela. Vacío = hueco "Foto pendiente" (no ponemos a otra persona como si fuera ella). */
  graciela: "",
  /** Tarjeta regalo. */
  regalo: U("1620733723572-11c53f73a416"),
};

/** Fotos de cada terapia y taller (las usan src/config/terapias.ts y talleres.ts). */
export const FOTOS_DETALLE = {
  relajante: U("1544161515-4ab6ce6db874"),
  descontracturante: U("1745327883508-b6cd32e5dde5"),
  energetico: U("1639162906614-0603b0ae95fd"),
  reflexologia: U("1675159364615-38e1f6b62282"),
  reiki: U("1585860095562-08f80ef43d43"),
  sonoterapia: U("1593810451410-8fbb422cc15e"),
  bach: U("1556767284-fd0dbf421a2d"),
  acompanamiento: U("1784584780166-7044c4b29b94"),
  presencia: U("1608405059861-b21a68ae76a2"),
  formacionReiki: U("1529693662653-9d480530a697"),
};

const isUnsplash = (src: string) => src.startsWith("https://images.unsplash.com/");

/** URL de la foto a un ancho concreto (Unsplash la recorta y comprime; las fotos propias se dejan tal cual). */
export const imgAt = (src: string, w: number) => (isUnsplash(src) ? `${src}?w=${w}&q=72&auto=format&fit=crop` : src);

/** srcSet para que el móvil descargue una foto pequeña y el escritorio una grande. */
export const imgSet = (src: string) =>
  isUnsplash(src) ? [480, 800, 1200, 1800].map((w) => `${imgAt(src, w)} ${w}w`).join(", ") : undefined;

/** Imagen para compartir por WhatsApp (1200×630, JPG). Las fotos propias se usan tal cual. */
export const ogImage = (src: string) => (isUnsplash(src) ? `${src}?w=1200&h=630&fit=crop&q=75&fm=jpg` : src);
