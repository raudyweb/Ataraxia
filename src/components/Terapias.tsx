import { useAnchors, useLang, usePick } from "@/i18n";
import { waLink } from "@/lib/site";
import { TERAPIAS } from "@/config/terapias";

const T = {
  es: {
    eyebrow: "Terapias",
    title: "Elige lo que necesitas hoy",
    text: "Si dudas, escríbenos por WhatsApp y te ayudamos a elegir.",
    book: "Pedir cita",
    msg: (s: string) => `Hola, quiero pedir cita para ${s}`,
  },
  ca: {
    eyebrow: "Teràpies",
    title: "Tria el que necessites avui",
    text: "Si dubtes, escriu-nos per WhatsApp i t'ajudem a triar.",
    book: "Demanar cita",
    msg: (s: string) => `Hola, vull demanar cita per a ${s}`,
  },
};

/** Lista de terapias a dos columnas, separadas por líneas finas. Cada una abre WhatsApp con el mensaje escrito. */
const Terapias = () => {
  const t = usePick()(T);
  const a = useAnchors();
  const lang = useLang();
  return (
    <section id={a.therapies} className="bg-lavender py-20 md:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-[560px] text-center">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="h2">{t.title}</h2>
          <p className="mt-4 text-violet-soft">{t.text}</p>
        </div>
        <div className="mt-12 grid border-t border-violet/20 md:grid-cols-2 md:gap-x-16">
          {TERAPIAS.map((x) => {
            const meta = [x.duration, x.price].filter(Boolean).join(" · ");
            return (
              <article key={x.id} className="flex flex-col gap-2 border-b border-violet/20 py-8">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="caps text-[1.6rem] leading-tight">{x.name[lang]}</h3>
                  {meta && <span className="text-[13px] uppercase tracking-[0.12em] text-violet-muted">{meta}</span>}
                </div>
                <p className="text-violet-soft">{x.text[lang]}</p>
                <a
                  href={waLink(t.msg(x.short[lang]))}
                  className="mt-1 inline-flex min-h-[44px] w-fit items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] no-underline"
                >
                  {t.book} <span aria-hidden="true">→</span>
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
