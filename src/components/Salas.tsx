import { useAnchors, useLang, usePick } from "@/i18n";
import { waLink } from "@/lib/site";
import { SALAS } from "@/config/salas";
import PhotoSlot from "./PhotoSlot";

const T = {
  es: {
    eyebrow: "Para profesionales",
    title: "Alquila nuestras salas para tus clases, talleres o terapias",
    cta: "Consultar disponibilidad",
    msg: "Hola, quiero consultar el alquiler de una sala",
    priceAsk: "Precio por hora: consúltanos",
  },
  ca: {
    eyebrow: "Per a professionals",
    title: "Lloga les nostres sales per a les teves classes, tallers o teràpies",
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
    <section id={a.rooms} className="py-20 md:py-24">
      <div className="wrap">
        <p className="eyebrow">{t.eyebrow}</p>
        <h2 className="h2 max-w-[700px]">{t.title}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SALAS.map((s, i) => (
            <article key={s.id} className="card overflow-hidden rounded-3xl">
              <PhotoSlot
                src={s.photo || undefined}
                alt={s.name[lang]}
                label={s.name[lang]}
                tone={i % 2 ? "light" : "mid"}
                className="h-60 w-full"
              />
              <div className="p-7">
                <h3 className="text-[1.9rem] leading-tight">{s.name[lang]}</h3>
                <p className="mt-2">{s.text[lang]}</p>
                <p className="mt-3 text-[15px] text-violet-muted">{s.price[lang] || t.priceAsk}</p>
              </div>
            </article>
          ))}
        </div>
        <a href={waLink(t.msg)} className="btn-primary mt-8">
          {t.cta}
        </a>
      </div>
    </section>
  );
};

export default Salas;
