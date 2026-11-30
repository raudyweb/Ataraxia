import { useAnchors, usePick } from "@/i18n";
import { waLink } from "@/lib/site";
import { FOTOS } from "@/config/fotos";
import PhotoSlot from "./PhotoSlot";

const T = {
  es: {
    eyebrow: "Tarjeta regalo",
    title: "Regala un rato de calma",
    text: "Para cualquier masaje, terapia o bono. Nos dices para quién es, te la preparamos y la recoges en el centro.",
    cta: "Pedir tarjeta regalo",
    msg: "Hola, quiero una tarjeta regalo",
    alt: "Velas encendidas y una toalla blanca enrollada",
  },
  ca: {
    eyebrow: "Targeta regal",
    title: "Regala una estona de calma",
    text: "Per a qualsevol massatge, teràpia o bo. Ens dius per a qui és, te la preparem i la reculls al centre.",
    cta: "Demanar targeta regal",
    msg: "Hola, vull una targeta regal",
    alt: "Espelmes enceses i una tovallola blanca enrotllada",
  },
};

/** Tarjeta regalo: foto a un lado y texto sobre violeta oscuro al otro. */
const Regalo = () => {
  const t = usePick()(T);
  const a = useAnchors();
  return (
    <section id={a.gift} className="bg-violet-deep text-cream">
      <div className="grid md:grid-cols-2">
        <PhotoSlot src={FOTOS.regalo || undefined} alt={t.alt} label={t.eyebrow} className="h-[300px] w-full md:h-full md:min-h-[420px]" />
        <div className="flex flex-col items-start justify-center px-6 py-14 md:px-16 md:py-20">
          <img src="/ornamento-claro.png" alt="" aria-hidden="true" width={102} height={62} className="mb-5 w-[78px]" />
          <p className="eyebrow text-lavender-mid">{t.eyebrow}</p>
          <h2 className="caps text-[2.1rem] leading-[1.08] text-cream md:text-[2.75rem]">{t.title}</h2>
          <p className="mt-4 max-w-[420px] text-cream/85">{t.text}</p>
          <a href={waLink(t.msg)} className="btn-light mt-8">
            {t.cta}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Regalo;
