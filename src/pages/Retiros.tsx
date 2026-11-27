import ServicePage from "@/components/ServicePage";
import PhotoSlot from "@/components/PhotoSlot";
import { useLang, usePick } from "@/i18n";
import { WA_HELLO, waLink } from "@/lib/site";
import { TALLERES } from "@/config/talleres";

const T = {
  es: {
    seoTitle: "Retiros, talleres y formación de Reiki en Sant Boi | Ataraxia",
    seoDescription:
      "Retiros de fin de semana, talleres y formación en Reiki Usui en Sant Boi de Llobregat. Plazas limitadas: reserva por WhatsApp.",
    eyebrow: "Retiros y talleres",
    intro: "Encuentros en grupo para aprender, compartir y regalarte tiempo. Plazas limitadas.",
    soon: "Próximamente",
    soonText: "Fechas por confirmar",
    reserve: "Reservar plaza",
    msg: (s: string) => `Hola, me interesa: ${s}`,
    notifyTitle: "¿Quieres enterarte de las próximas fechas?",
    notifyText: "Escríbenos y te avisamos cuando abramos plazas.",
    notifyCta: "Avisadme por WhatsApp",
    notifyMsg: "Hola, quiero que me aviséis de los próximos retiros y talleres",
    locale: "es-ES",
  },
  ca: {
    seoTitle: "Recessos, tallers i formació de Reiki a Sant Boi | Ataraxia",
    seoDescription:
      "Recessos de cap de setmana, tallers i formació en Reiki Usui a Sant Boi de Llobregat. Places limitades: reserva per WhatsApp.",
    eyebrow: "Recessos i tallers",
    intro: "Trobades en grup per aprendre, compartir i regalar-te temps. Places limitades.",
    soon: "Properament",
    soonText: "Dates per confirmar",
    reserve: "Reservar plaça",
    msg: (s: string) => `Hola, m'interessa: ${s}`,
    notifyTitle: "Vols saber les properes dates?",
    notifyText: "Escriu-nos i t'avisem quan obrim places.",
    notifyCta: "Aviseu-me per WhatsApp",
    notifyMsg: "Hola, vull que m'aviseu dels propers recessos i tallers",
    locale: "ca-ES",
  },
};

/** Fecha de hoy (AAAA-MM-DD) para ocultar los talleres que ya han pasado. */
const todayIso = () => new Date().toISOString().slice(0, 10);

const Retiros = () => {
  const t = usePick()(T);
  const lang = useLang();
  const items = TALLERES.filter((x) => !x.date || x.date >= todayIso());
  return (
    <ServicePage page="retiros" seoTitle={t.seoTitle} seoDescription={t.seoDescription} eyebrow={t.eyebrow} intro={t.intro}>
      <section className="pb-16 md:pb-24">
        <div className="wrap grid gap-12 md:grid-cols-2 md:gap-10">
          {items.map((x) => {
            const d = x.date ? new Date(`${x.date}T12:00:00`) : null;
            const when = d ? d.toLocaleDateString(t.locale, { weekday: "long", day: "numeric", month: "long" }) : t.soonText;
            return (
              <article key={x.id} id={x.id} className="flex flex-col">
                <div className="relative">
                  <PhotoSlot src={x.photo || undefined} alt={x.title[lang]} label={x.title[lang]} className="aspect-[4/3] w-full rounded-[28px]" />
                  <span className="absolute left-5 top-5 rounded-[2px] bg-cream/95 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-violet">
                    {d ? d.toLocaleDateString(t.locale, { day: "numeric", month: "short" }) : t.soon}
                  </span>
                </div>
                <h2 className="caps mt-6 text-[1.9rem] leading-[1.1]">{x.title[lang]}</h2>
                <p className="mt-2 text-[13px] font-medium uppercase tracking-[0.14em] text-violet">
                  {[when, x.details[lang]].filter(Boolean).join(" · ")}
                </p>
                <p className="mt-4 flex-grow text-violet-soft">{x.text[lang]}</p>
                <a href={waLink(t.msg(x.title[lang]))} className="btn-outline mt-6 self-start">
                  {t.reserve}
                </a>
              </article>
            );
          })}
        </div>
        <div className="wrap mt-16 md:mt-20">
          <div className="flex flex-col items-center gap-4 rounded-[4px] bg-lavender px-6 py-10 text-center md:flex-row md:justify-between md:px-10 md:text-left">
            <div>
              <h2 className="caps text-[1.6rem] leading-tight">{t.notifyTitle}</h2>
              <p className="mt-1 text-violet-soft">{t.notifyText}</p>
            </div>
            <a href={waLink(t.notifyMsg)} className="btn-primary shrink-0">
              {t.notifyCta}
            </a>
          </div>
        </div>
      </section>
    </ServicePage>
  );
};

export default Retiros;
