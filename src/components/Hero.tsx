import { useAnchors, useLang, usePick } from "@/i18n";
import { GOOGLE_RATING, WA_HELLO, waLink } from "@/lib/site";
import { FOTOS } from "@/config/fotos";

const T = {
  es: {
    // Lema sacado de su Instagram
    title: "Escucha lo que tu cuerpo te pide hoy",
    text: "Para quien busca calma, contacto y un rato para volver a sí.",
    cta: "Pide tu cita",
    more: "Ver terapias",
    rating: "en Google",
    alt: "Graciela dando una sesión en Ataraxia",
    pending: "Foto pendiente · portada",
  },
  ca: {
    title: "Escolta el que el teu cos et demana avui",
    text: "Per a qui busca calma, contacte i una estona per tornar a si.",
    cta: "Demana la teva cita",
    more: "Veure teràpies",
    rating: "a Google",
    alt: "La Graciela fent una sessió a Ataraxia",
    pending: "Foto pendent · portada",
  },
};

/** Portada a pantalla completa con el título centrado sobre la foto. Sin foto: fondo violeta oscuro. */
const Hero = () => {
  const t = usePick()(T);
  const a = useAnchors();
  const lang = useLang();
  return (
    <section className="relative isolate flex min-h-[560px] items-center justify-center overflow-hidden bg-violet-deep text-cream md:min-h-[640px] lg:h-[calc(100svh-75px)] lg:max-h-[780px]">
      {FOTOS.portada ? (
        <>
          <img src={FOTOS.portada} alt={t.alt} fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover" />
          {/* Velo para que el texto se lea sobre cualquier foto */}
          <div className="absolute inset-0 -z-10 bg-[#2A2346]/40" aria-hidden="true" />
        </>
      ) : (
        <>
          <img
            src="/ornamento-claro.png"
            alt=""
            aria-hidden="true"
            width={190}
            height={105}
            className="absolute left-1/2 top-1/2 -z-10 w-[min(70vw,560px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.06]"
          />
          <span className="absolute bottom-4 right-5 text-[11px] uppercase tracking-[0.16em] text-cream/45">{t.pending}</span>
        </>
      )}
      <div className="wrap flex max-w-[860px] flex-col items-center py-20 text-center">
        <h1 className="caps text-[2.5rem] leading-[1.08] text-cream md:text-[4rem]">{t.title}</h1>
        <p className="mt-5 max-w-[440px] text-[15.5px] text-cream/90">{t.text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={waLink(WA_HELLO[lang])} className="btn-light">
            {t.cta}
          </a>
          <a href={`#${a.therapies}`} className="btn text-cream/90 underline decoration-cream/40 underline-offset-[6px] hover:text-cream">
            {t.more}
          </a>
        </div>
        {GOOGLE_RATING && (
          <p className="mt-8 text-[13px] tracking-[0.08em] text-cream/80">
            <span aria-hidden="true">★★★★★</span> {GOOGLE_RATING} {t.rating}
          </p>
        )}
      </div>
    </section>
  );
};

export default Hero;
