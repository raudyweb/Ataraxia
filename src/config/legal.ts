import { BUSINESS } from "@/lib/site";

/**
 * Datos del titular de la web para el aviso legal y la política de privacidad.
 *
 * TODO: rellenar con los datos reales que dé la clienta. No inventar nada.
 * ¿Graciela Sánchez como autónoma o una sociedad (en eInforma aparece "Ataraxia Valloris S.L.", sin confirmar)?
 * Mientras un dato esté vacío, en la web aparece "[pendiente]".
 */
export const LEGAL_OWNER = {
  /** Nombre y apellidos (autónomo) o razón social (empresa). TODO */
  name: "",
  /** NIF / CIF. TODO */
  taxId: "",
  /** Domicilio fiscal o social completo. TODO (puede no ser el del centro) */
  address: "",
  /** Datos del Registro Mercantil, solo si es una sociedad. TODO o dejar vacío si es autónoma */
  registry: "",
  /** Email para temas legales y de privacidad. TODO */
  email: BUSINESS.email,
  /** Teléfono de contacto. TODO: confirmar */
  phone: BUSINESS.phone,
};

/** Fecha de la última revisión de los textos legales (AAAA-MM-DD). */
export const LEGAL_UPDATED = "2026-11-27";
