import { useLang, usePick, useAnchors, useCommon } from "@/i18n";
import { BUSINESS, GOOGLE_RATING, WA_HELLO, telLink, waLink } from "@/lib/site";
import PhotoSlot from "./PhotoSlot";

const T = {
  es: {
    eyebrow: "Centro de terapias alternativas · Sant Boi de Llobregat",
    // Lema sacado de su Instagram
    title: "Escucha lo que tu cuerpo te pide hoy",
    text: "Masajes, reiki, flores de Bach y sonoterapia en un espacio tranquilo para parar, respirar y conectar con tu interior.",
    rating: "en Google",
    readReviews: "Leer opiniones",
    photo: "sala principal con luz cálida",
    photoAlt: "Sala principal de Ataraxia",
  },
  ca: {
    eyebrow: "Centre de teràpies alternatives · Sant Boi de Llobregat",
    title: "Escolta el que el teu cos et demana avui",
    text: "Massatges, reiki, flors de Bach i sonoteràpia en un espai tranquil per aturar-te, respirar i connectar amb el teu interior.",
    rating: "a Google",
    readReviews: "Llegir opinions",
    photo: "sala principal amb llum càlida",
    photoAlt: "Sala principal d'Ataraxia",
  },
};

const Hero = () => {
  const t = usePick()(T);
  const c = useCommon();
  const a = useAnchors();
  const lang = useLang();
  return (
    <section className="bg-lavender">
      <div className="wrap flex flex-wrap items-center gap-10 py-14 md:gap-12 md:py-20">
        <div className="min-w-0 flex-[1_1_440px]">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="text-[2.75rem] leading-[1.04] md:text-[4.5rem]">{t.title}</h1>
          <p className="mb-8 mt-5 max-w-[520px] text-[19px]">{t.text}</p>
          <div className="flex flex-wrap gap-3">
            <a href={waLink(WA_HELLO[lang])} className="btn-primary">
              {c.bookWhatsapp}
            </a>
            <a href={telLink} className="btn-outline">
              {c.call} {BUSINESS.phoneDisplay}
            </a>
          </div>
          {GOOGLE_RATING && (
            <p className="mt-6 text-[15px] text-violet-soft">
              <span className="tracking-[0.1em] text-violet" aria-hidden="true">
                ★★★★★
              </span>{" "}
              {GOOGLE_RATING} {t.rating} · <a href={`#${a.reviews}`}>{t.readReviews}</a>
            </p>
          )}
        </div>
        <PhotoSlot
          label={t.photo}
          alt={t.photoAlt}
          className="h-[340px] min-w-0 flex-[1_1_360px] rounded-[200px_200px_24px_24px] md:h-[460px]"
        />
      </div>
    </section>
  );
};

export default Hero;
