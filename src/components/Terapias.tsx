import { useAnchors, useLang, usePick } from "@/i18n";
import { waLink } from "@/lib/site";
import { TERAPIAS } from "@/config/terapias";

const T = {
  es: {
    eyebrow: "Terapias",
    title: "Elige lo que necesitas hoy. Si dudas, te ayudamos por WhatsApp.",
    book: (s: string) => `Pedir cita para ${s}`,
    msg: (s: string) => `Hola, quiero pedir cita para ${s}`,
  },
  ca: {
    eyebrow: "Teràpies",
    title: "Tria el que necessites avui. Si dubtes, t'ajudem per WhatsApp.",
    book: (s: string) => `Demanar cita per a ${s}`,
    msg: (s: string) => `Hola, vull demanar cita per a ${s}`,
  },
};

const Terapias = () => {
  const t = usePick()(T);
  const a = useAnchors();
  const lang = useLang();
  return (
    <section id={a.therapies} className="py-20 md:py-24">
      <div className="wrap">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 className="h2 max-w-[660px]">{t.title}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TERAPIAS.map((x) => {
            const meta = [x.duration, x.price].filter(Boolean).join(" · ");
            return (
              <article key={x.id} className="card flex flex-col gap-2.5 p-7">
                <h3 className="text-[1.9rem] leading-tight">{x.name[lang]}</h3>
                <p className="flex-grow">{x.text[lang]}</p>
                {meta && <p className="mt-1 text-[15px] text-violet-muted">{meta}</p>}
                <a href={waLink(t.msg(x.short[lang]))} className="inline-flex min-h-[44px] items-center font-medium">
                  {t.book(x.short[lang])} <span aria-hidden="true">&nbsp;→</span>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Terapias;
