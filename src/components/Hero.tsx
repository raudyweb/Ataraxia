import { useAnchors, useLang, usePick } from "@/i18n";
import { GOOGLE_RATING, WA_HELLO, waLink } from "@/lib/site";
import { FOTOS, imgAt, imgSet } from "@/config/fotos";

const T = {
  es: {
    // Lema sacado de su Instagram
    title: "Escucha lo que tu cuerpo te pide hoy",
    text: "Masajes y terapias holísticas en Sant Boi para quien busca calma, contacto y un rato para volver a sí.",
    cta: "Pide tu cita",
    more: "Ver qué ofrecemos",
    rating: "en Google",
    alt: "Manos de terapeuta junto al rostro de una persona tumbada, con luz cálida",
    pending: "Foto pendiente · portada",
  },
  ca: {
    title: "Escolta el que el teu cos et demana avui",
    text: "Massatges i teràpies holístiques a Sant Boi per a qui busca calma, contacte i una estona per tornar a si.",
    cta: "Demana la teva cita",
    more: "Veure què oferim",
    rating: "a Google",
    alt: "Mans de terapeuta al costat del rostre d'una persona estirada, amb llum càlida",
    pending: "Foto pendent · portada",
  },
};

/** Portada a pantalla completa con el título centrado sobre la foto. Sin foto: fondo violeta oscuro. */
const Hero = () => {
  const t = usePick()(T);
  const a = useAnchors();
  const lang = useLang();
  return (
    <section className="relative isolate flex min-h-[560px] items-center justify-center overflow-hidden bg-violet-deep text-cream md:min-h-[640px] lg:h-[calc(100svh-77px)] lg:max-h-[800px]">
      {FOTOS.portada ? (
        <>
          <img
            src={imgAt(FOTOS.portada, 1800)}
            srcSet={imgSet(FOTOS.portada)}
            sizes="100vw"
            alt={t.alt}
            fetchPriority="high"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          {/* Velo violeta para que el texto se lea sobre cualquier foto */}
          <div className="absolute inset-0 -z-10 bg-[#2A2346]/45" aria-hidden="true" />
        </>
      ) : (
        <span className="absolute bottom-4 right-5 text-[11px] uppercase tracking-[0.16em] text-cream/45">{t.pending}</span>
      )}
      <div className="wrap flex max-w-[860px] flex-col items-center py-20 text-center">
        <h1 className="caps text-[2.5rem] leading-[1.08] text-cream md:text-[4rem]">{t.title}</h1>
        <p className="mt-5 max-w-[460px] text-[16px] text-cream/90">{t.text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={waLink(WA_HELLO[lang])} className="btn-light">
            {t.cta}
          </a>
          <a href={`#${a.proposals}`} className="btn text-cream/90 underline decoration-cream/40 underline-offset-[6px] hover:text-cream">
            {t.more}
          </a>
        </div>
        {GOOGLE_RATING && (
          <p className="mt-8 text-[13px] tracking-[0.08em] text-cream/85">
            <span aria-hidden="true">★★★★★</span> {GOOGLE_RATING} {t.rating}
          </p>
        )}
      </div>
    </section>
  );
};

export default Hero;
