import { Link } from "react-router-dom";
import { SERVICES, href, useAnchors, useCommon, useLang, usePick } from "@/i18n";
import { FOTOS, imgAt, imgSet } from "@/config/fotos";

const T = {
  es: {
    eyebrow: "Qué ofrecemos",
    title: "Nuestras propuestas",
    text: {
      masajes: "Relajante, descontracturante, energético y reflexología.",
      holisticas: "Reiki, sonoterapia, flores de Bach y acompañamiento emocional.",
      retiros: "Encuentros en grupo, formaciones de reiki y retiros de fin de semana.",
    },
  },
  ca: {
    eyebrow: "Què oferim",
    title: "Les nostres propostes",
    text: {
      masajes: "Relaxant, descontracturant, energètic i reflexologia.",
      holisticas: "Reiki, sonoteràpia, flors de Bach i acompanyament emocional.",
      retiros: "Trobades en grup, formacions de reiki i recessos de cap de setmana.",
    },
  },
};

/**
 * Franjas grandes con foto que llevan a la página de cada propuesta (como "Meine Angebote" de la referencia).
 * Cada franja dice qué hay dentro para que se entienda sin entrar.
 */
const Propuestas = () => {
  const t = usePick()(T);
  const c = useCommon();
  const a = useAnchors();
  const lang = useLang();
  return (
    <section id={a.proposals} className="pb-20 md:pb-28">
      <div className="mx-auto w-full max-w-[960px] px-6">
        <div className="mb-10 text-center">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="h2 text-violet">{t.title}</h2>
        </div>
        <div className="flex flex-col gap-4">
          {SERVICES.map((key) => (
            <Link
              key={key}
              to={href(key, lang)}
              className="group relative isolate flex min-h-[170px] flex-col justify-end overflow-hidden rounded-[4px] bg-violet-deep p-6 no-underline md:min-h-[200px] md:p-9"
            >
              <img
                src={imgAt(FOTOS[key], 1200)}
                srcSet={imgSet(FOTOS[key])}
                sizes="(min-width: 960px) 920px, 100vw"
                alt=""
                loading="lazy"
                className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#2A2346]/80 via-[#2A2346]/35 to-[#2A2346]/10" aria-hidden="true" />
              <span className="caps text-[1.7rem] leading-none text-cream md:text-[2.2rem]">{c[key]}</span>
              <span className="mt-3 flex items-end justify-between gap-4">
                <span className="max-w-[460px] text-[15px] leading-snug text-cream/90">{t.text[key]}</span>
                <span className="hidden shrink-0 items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] text-cream sm:inline-flex">
                  {c.seeMore}
                  <span aria-hidden="true" className="transition-transform duration-200 ease-out group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Propuestas;
