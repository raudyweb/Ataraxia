import { useLang, usePick } from "@/i18n";
import { waLink } from "@/lib/site";
import type { Terapia } from "@/config/terapias";
import PhotoSlot from "./PhotoSlot";

const T = {
  es: {
    forWho: "Para ti",
    book: (s: string) => `Pedir cita para ${s}`,
    msg: (s: string) => `Hola, quiero pedir cita para ${s}`,
  },
  ca: {
    forWho: "Per a tu",
    book: (s: string) => `Demanar cita per a ${s}`,
    msg: (s: string) => `Hola, vull demanar cita per a ${s}`,
  },
};

/** Terapias en filas con foto, alternando el lado de la foto en escritorio. Cada una con su botón de WhatsApp. */
const TerapiaList = ({ items }: { items: Terapia[] }) => {
  const t = usePick()(T);
  const lang = useLang();
  return (
    <section className="pb-20 md:pb-28">
      <div className="wrap flex flex-col gap-16 md:gap-24">
        {items.map((x, i) => {
          const meta = [x.duration, x.price].filter(Boolean).join(" · ");
          return (
            <article key={x.id} id={x.id} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <PhotoSlot
                src={x.photo || undefined}
                alt={x.name[lang]}
                label={x.name[lang]}
                className={`aspect-[4/3] w-full rounded-[28px] ${i % 2 ? "md:order-2" : ""}`}
              />
              <div className="md:px-4">
                <h2 className="caps text-[2rem] leading-[1.1] md:text-[2.4rem]">{x.name[lang]}</h2>
                {meta && <p className="mt-2 text-[13px] font-medium uppercase tracking-[0.14em] text-violet">{meta}</p>}
                <p className="mt-5 text-violet-soft">{x.text[lang]}</p>
                <p className="mt-5 border-l-2 border-violet/30 pl-4 text-[15px] text-violet-text">
                  <span className="mr-2 text-[11px] font-medium uppercase tracking-[0.18em] text-violet">{t.forWho}</span>
                  {x.forWho[lang]}
                </p>
                <a href={waLink(t.msg(x.short[lang]))} className="btn-outline mt-7">
                  {t.book(x.short[lang])}
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default TerapiaList;
