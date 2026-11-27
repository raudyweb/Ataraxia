import { openingHoursSchema } from "@/lib/hours";
import type { Lang } from "@/i18n";

/**
 * Datos del sitio y del negocio.
 * URL PÚBLICA DE LA WEB: único sitio donde se define.
 * La usan canonical, Open Graph, hreflang, JSON-LD, sitemap.xml y robots.txt.
 * TODO: cuando el dominio centrodeterapiasataraxia.com apunte a Cloudflare, cambiar DEFAULT_SITE_URL
 * (o definir VITE_SITE_URL en Cloudflare) y volver a publicar.
 */
export const DEFAULT_SITE_URL = "https://ataraxia-4be.pages.dev";
export const SITE_URL = (import.meta.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, "");

export const SITE_NAME = "Ataraxia";

export const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`);

export const BUSINESS = {
  name: "Ataraxia · Centre de Teràpies Alternatives",
  /** Móvil y WhatsApp. */
  phone: "+34 673 81 16 63",
  phoneDisplay: "673 81 16 63",
  whatsapp: "34673811663",
  // TODO: email de contacto (la web actual no tiene ninguno público)
  email: "",
  street: "Carrer Mossèn Antoni Solanas, 32",
  postalCode: "08830",
  city: "Sant Boi de Llobregat",
  region: "Barcelona",
  country: "ES",
  instagram: "https://www.instagram.com/santeataraxia/",
  facebook: "https://www.facebook.com/TerapiasAlternativasAtaraxia/",
  maps: "https://www.google.com/maps/search/?api=1&query=Ataraxia+Carrer+Mossen+Antoni+Solanas+32+Sant+Boi+de+Llobregat",
  directions: "https://www.google.com/maps/dir/?api=1&destination=Carrer+Mossen+Antoni+Solanas+32+08830+Sant+Boi+de+Llobregat",
  mapEmbed: "https://maps.google.com/maps?q=Carrer%20Moss%C3%A8n%20Antoni%20Solanas%2032%2C%2008830%20Sant%20Boi%20de%20Llobregat&z=16&output=embed",
};

/** Enlaces de reseñas de Google. */
// TODO: poner el enlace directo a la ficha de Google de Ataraxia (ahora abre una búsqueda en Maps).
export const GOOGLE_REVIEWS_URL = BUSINESS.maps;
// TODO: enlace "Pedir reseñas" de Google Business Profile (https://g.page/r/XXXX/review). Vacío = no se muestra el botón.
export const GOOGLE_WRITE_REVIEW_URL = "";
// TODO: confirmar nota en Google (los directorios dicen 5,0). Vacío = no se muestra la nota.
export const GOOGLE_RATING = "5,0";

/** Enlace de WhatsApp con el mensaje ya escrito. */
export const waLink = (text?: string) =>
  `https://wa.me/${BUSINESS.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const WA_HELLO: Record<Lang, string> = {
  es: "Hola, quiero pedir cita",
  ca: "Hola, vull demanar cita",
};

export const telLink = `tel:${BUSINESS.phone.replace(/\s/g, "")}`;

const address = {
  "@type": "PostalAddress",
  streetAddress: BUSINESS.street,
  postalCode: BUSINESS.postalCode,
  addressLocality: BUSINESS.city,
  addressRegion: BUSINESS.region,
  addressCountry: BUSINESS.country,
};

/** Ficha de negocio para Google (panel de la derecha y mapa). */
export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  "@id": `${SITE_URL}/#ataraxia`,
  name: BUSINESS.name,
  url: `${SITE_URL}/`,
  image: [abs("/og/ataraxia.jpg")],
  logo: abs("/icon-512.png"),
  description:
    "Centro de terapias alternativas en Sant Boi de Llobregat: masajes, reiki, flores de Bach, sonoterapia, retiros y talleres.",
  telephone: BUSINESS.phone,
  address,
  hasMap: BUSINESS.maps,
  // Sale de src/lib/hours.ts, el mismo horario que se ve en la web
  openingHoursSpecification: openingHoursSchema(),
  sameAs: [BUSINESS.instagram, BUSINESS.facebook],
};

/** Migas de pan para Google: Ataraxia › Masajes. */
export const breadcrumb = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});
