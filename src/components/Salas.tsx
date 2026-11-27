import { useAnchors, useLang, usePick } from "@/i18n";
import { waLink } from "@/lib/site";
import { SALAS } from "@/config/salas";
import PhotoSlot from "./PhotoSlot";

const T = {
  es: {
    eyebrow: "Alquiler de salas",
    title: "Salas para profesionales",
    intro: "Para tus clases, talleres o sesiones, en un espacio cuidado y listo para usar.",
    cta: "Consultar disponibilidad",
    msg: "Hola, quiero consultar el alquiler de una sala",
    priceAsk: "Precio por hora: consúltanos",
  },
  ca: {
    eyebrow: "Lloguer de sales",
    title: "Sales per a professionals",
    intro: "Per a les teves classes, tallers o sessions, en un espai cuidat i a punt per fer servir.",
    cta: "Consultar disponibilitat",
    msg: "Hola, vull consultar el lloguer d'una sala",
    priceAsk: "Preu per hora: consulta'ns",
  },
};

const Salas = () => {
  const t = usePick()(T);
  const a = useAnchors();
  const lang = useLang();
  return (
    <section id={a.rooms} className="py-20 md:py-28">
      <div className="wrap">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 className="h2">{t.title}</h2>
        <p className="mt-4 max-w-[560px] text-violet-soft">{t.intro}</p>
        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-10">
          {SALAS.map((s, i) => (
            <article key={s.id} className="flex flex-col gap-6">
              <PhotoSlot
                src={s.photo || undefined}
                alt={s.name[lang]}
                label={s.name[lang]}
                tone={i % 2 ? "light" : "mid"}
                className="aspect-[3/2] w-full rounded-[28px]"
              />
              <div>
                <h3 className="caps text-[1.5rem] leading-tight">
                  {/* El tamaño ("40 m²") sin mayúsculas, para que no salga "M²" */}
                  {s.name[lang].split(" · ")[0]}
                  {s.name[lang].includes(" · ") && (
                    <span className="normal-case"> · {s.name[lang].split(" · ")[1]}</span>
                  )}
                </h3>
                <p className="mt-2 text-violet-soft">{s.text[lang]}</p>
                <p className="mt-3 text-[12px] font-medium uppercase tracking-[0.14em] text-violet">{s.price[lang] || t.priceAsk}</p>
              </div>
            </article>
          ))}
        </div>
        <a href={waLink(t.msg)} className="btn-outline mt-12">
          {t.cta}
        </a>
      </div>
    </section>
  );
};

export default Salas;
