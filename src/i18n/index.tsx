import { createContext, useContext, type ReactNode } from "react";

/**
 * Idiomas de la web.
 * - Castellano sin prefijo: /            /aviso-legal
 * - Catalán con /ca:        /ca          /ca/avis-legal
 *
 * Cada componente guarda sus textos en un objeto { es, ca } y usa `usePick()(textos)`.
 * TODO: revisión del catalán por una persona nativa.
 */
export const LANGS = ["es", "ca"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "es";

export const LANG_LABEL: Record<Lang, string> = { es: "Castellano", ca: "Català" };
export const LANG_SHORT: Record<Lang, string> = { es: "ES", ca: "CA" };
export const OG_LOCALE: Record<Lang, string> = { es: "es_ES", ca: "ca_ES" };

export type PageKey = "home" | "legal" | "privacy" | "cookies" | "notFound";

/** Páginas legales: no van al sitemap ni se indexan. */
export const LEGAL_PAGES = ["legal", "privacy", "cookies"] as const;

const SLUGS: Record<Exclude<PageKey, "notFound">, Record<Lang, string>> = {
  home: { es: "", ca: "" },
  legal: { es: "aviso-legal", ca: "avis-legal" },
  privacy: { es: "politica-privacidad", ca: "politica-privacitat" },
  cookies: { es: "politica-cookies", ca: "politica-galetes" },
};

/** Ruta de una página en un idioma, con ancla opcional: href("home", "ca", "terapies") → "/ca#terapies" */
export const href = (page: Exclude<PageKey, "notFound">, lang: Lang, hash?: string) => {
  const prefix = lang === DEFAULT_LANG ? "" : `/${lang}`;
  const slug = SLUGS[page][lang];
  const path = slug ? `${prefix}/${slug}` : prefix || "/";
  return hash ? `${path}#${hash}` : path;
};

/** Todas las rutas públicas (para el router, el prerender y el sitemap). */
export const ROUTES = (Object.keys(SLUGS) as Exclude<PageKey, "notFound">[]).flatMap((page) =>
  LANGS.map((lang) => ({ page, lang, path: href(page, lang) })),
);

type Ctx = { lang: Lang; page: PageKey };
const LangContext = createContext<Ctx>({ lang: DEFAULT_LANG, page: "home" });

export const LangProvider = ({ lang, page, children }: Ctx & { children: ReactNode }) => (
  <LangContext.Provider value={{ lang, page }}>{children}</LangContext.Provider>
);

export const useLang = () => useContext(LangContext).lang;
export const usePage = () => useContext(LangContext).page;

/** Elige el texto del idioma actual. */
export const usePick = () => {
  const lang = useLang();
  return <T,>(t: Record<Lang, T>): T => t[lang];
};

/** Anclas de las secciones de la portada (traducidas). */
export const ANCHORS = {
  es: { therapies: "terapias", workshops: "talleres", rooms: "salas", gift: "regalo", about: "nosotros", reviews: "opiniones", visit: "horario" },
  ca: { therapies: "terapies", workshops: "tallers", rooms: "sales", gift: "regal", about: "nosaltres", reviews: "opinions", visit: "horari" },
} satisfies Record<Lang, Record<string, string>>;

export const useAnchors = () => ANCHORS[useLang()];

/** Textos compartidos por varias secciones. */
export const COMMON = {
  es: {
    therapies: "Terapias",
    workshops: "Retiros y talleres",
    rooms: "Alquiler de salas",
    about: "Nosotros",
    hours: "Horario",
    book: "Pedir cita",
    bookWhatsapp: "Pide cita por WhatsApp",
    call: "Llamar",
    directions: "Cómo llegar",
    arrive: "Llegar",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    goHome: "Ataraxia, ir al inicio",
    language: "Idioma",
    photoPending: "Foto pendiente",
    legal: "Aviso legal",
    privacy: "Privacidad",
    cookies: "Cookies",
    wellbeing: "Nuestras terapias son de bienestar y no sustituyen la atención médica.",
  },
  ca: {
    therapies: "Teràpies",
    workshops: "Recessos i tallers",
    rooms: "Lloguer de sales",
    about: "Nosaltres",
    hours: "Horari",
    book: "Demanar cita",
    bookWhatsapp: "Demana cita per WhatsApp",
    call: "Trucar",
    directions: "Com arribar",
    arrive: "Arribar",
    openMenu: "Obrir el menú",
    closeMenu: "Tancar el menú",
    goHome: "Ataraxia, anar a l'inici",
    language: "Idioma",
    photoPending: "Foto pendent",
    legal: "Avís legal",
    privacy: "Privacitat",
    cookies: "Galetes",
    wellbeing: "Les nostres teràpies són de benestar i no substitueixen l'atenció mèdica.",
  },
} satisfies Record<Lang, Record<string, string>>;

export const useCommon = () => COMMON[useLang()];
