import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { href, useAnchors, useCommon, useLang, usePick } from "@/i18n";
import { BUSINESS } from "@/lib/site";
import { weekRows } from "@/lib/hours";

const T = {
  es: {
    eyebrow: "Te esperamos",
    showMap: "Ver mapa",
    mapNote: "El mapa lo carga Google Maps, que puede usar cookies propias.",
    more: "Más información",
    mapTitle: "Mapa de Ataraxia en Sant Boi de Llobregat",
    byAppointment: "Solo con cita previa.",
  },
  ca: {
    eyebrow: "T'esperem",
    showMap: "Veure el mapa",
    mapNote: "El mapa el carrega Google Maps, que pot utilitzar galetes pròpies.",
    more: "Més informació",
    mapTitle: "Mapa d'Ataraxia a Sant Boi de Llobregat",
    byAppointment: "Només amb cita prèvia.",
  },
};

/** Dirección, horario y mapa (Google Maps solo se carga al pulsar "Ver mapa", para no poner cookies sin permiso). */
const Visita = () => {
  const t = usePick()(T);
  const c = useCommon();
  const a = useAnchors();
  const lang = useLang();
  const [map, setMap] = useState(false);
  return (
    <section id={a.visit} className="py-20 md:py-24">
      <div className="wrap flex flex-wrap gap-12">
        <div className="min-w-0 flex-[1_1_380px]">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="h2">{BUSINESS.street}</h2>
          <p className="mb-6 mt-3">
            {BUSINESS.postalCode} {BUSINESS.city}
          </p>
          <a href={BUSINESS.directions} className="btn-primary" target="_blank" rel="noopener">
            {c.directions}
          </a>
          <div className="mt-8 h-[300px] overflow-hidden rounded-3xl border border-lavender-line">
            {map ? (
              <iframe
                src={BUSINESS.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={t.mapTitle}
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-4 bg-lavender px-6 text-center">
                <MapPin size={32} strokeWidth={1.25} aria-hidden="true" className="text-violet" />
                <button type="button" className="btn-outline" onClick={() => setMap(true)}>
                  {t.showMap}
                </button>
                <p className="max-w-sm text-sm text-violet-muted">
                  {t.mapNote} <Link to={href("cookies", lang)}>{t.more}</Link>
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="card min-w-0 flex-[1_1_380px] self-start rounded-3xl p-7">
          <h3 className="mb-3 text-[1.9rem]">{c.hours}</h3>
          <dl>
            {weekRows(lang).map((r) => (
              <div key={r.day} className="flex justify-between gap-4 border-b border-lavender-line py-2.5 last:border-b-0">
                <dt>{r.day}</dt>
                <dd className={`text-right ${r.closed ? "text-violet-muted" : ""}`}>{r.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-violet-muted">{t.byAppointment}</p>
        </div>
      </div>
    </section>
  );
};

export default Visita;
