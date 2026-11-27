import { useAnchors, useLang, usePick } from "@/i18n";
import { waLink } from "@/lib/site";
import { TALLERES } from "@/config/talleres";

const T = {
  es: {
    eyebrow: "Retiros y talleres",
    title: "Aprende y comparte en grupo",
    text: "Formaciones de reiki, talleres y retiros de fin de semana. Plazas limitadas: resérvala por WhatsApp.",
    soon: "Próximamente",
    soonShort: "Pronto",
    reserve: "Reservar plaza",
    msg: (s: string) => `Hola, me interesa: ${s}`,
    locale: "es-ES",
  },
  ca: {
    eyebrow: "Recessos i tallers",
    title: "Aprèn i comparteix en grup",
    text: "Formacions de reiki, tallers i recessos de cap de setmana. Places limitades: reserva-la per WhatsApp.",
    soon: "Properament",
    soonShort: "Aviat",
    reserve: "Reservar plaça",
    msg: (s: string) => `Hola, m'interessa: ${s}`,
    locale: "ca-ES",
  },
};

/** Fecha de hoy (AAAA-MM-DD) para ocultar los talleres que ya han pasado. */
const todayIso = () => new Date().toISOString().slice(0, 10);

const Talleres = () => {
  const t = usePick()(T);
  const a = useAnchors();
  const lang = useLang();
  const items = TALLERES.filter((x) => !x.date || x.date >= todayIso());
  return (
    <section id={a.workshops} className="bg-lavender py-20 md:py-28">
      <div className="wrap flex flex-wrap items-start gap-12">
        <div className="min-w-0 flex-[1_1_320px]">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="h2">{t.title}</h2>
          <p className="mt-4 text-violet-soft">{t.text}</p>
        </div>
        <div className="flex min-w-0 flex-[2_1_520px] flex-col gap-4">
          {items.map((x, i) => {
            const d = x.date ? new Date(`${x.date}T12:00:00`) : null;
            const month = d ? d.toLocaleDateString(t.locale, { month: "short" }).replace(".", "") : t.soonShort;
            return (
              <article key={x.id} className="flex flex-wrap items-center gap-5 rounded-[4px] bg-cream p-6">
                <div
                  className={`flex h-20 w-20 shrink-0 flex-col md:h-24 md:w-24 items-center justify-center rounded-[2px] leading-tight text-cream ${i % 2 ? "bg-violet-deep" : "bg-violet"}`}
                  aria-hidden={!d}
                >
                  <span className="text-[13px] uppercase tracking-wider">{month}</span>
                  {d && <span className="font-display text-[2.4rem] font-light leading-none">{d.getDate()}</span>}
                </div>
                <div className="min-w-0 flex-[1_1_220px]">
                  <h3 className="caps text-[1.5rem] leading-tight">{x.title[lang]}</h3>
                  <p className="mt-1 text-violet-soft">{x.details[lang] || t.soon}</p>
                </div>
                <a href={waLink(t.msg(x.title[lang]))} className="btn-outline">
                  {t.reserve}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Talleres;
