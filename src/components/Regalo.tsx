import { useAnchors, usePick } from "@/i18n";
import { waLink } from "@/lib/site";

const T = {
  es: {
    title: "Regala un rato de calma",
    text: "Tarjetas regalo para cualquier terapia o bono. Te la preparamos y la recoges en el centro.",
    cta: "Pedir tarjeta regalo",
    msg: "Hola, quiero una tarjeta regalo",
  },
  ca: {
    title: "Regala una estona de calma",
    text: "Targetes regal per a qualsevol teràpia o bo. Te la preparem i la reculls al centre.",
    cta: "Demanar targeta regal",
    msg: "Hola, vull una targeta regal",
  },
};

const Regalo = () => {
  const t = usePick()(T);
  const a = useAnchors();
  return (
    <section id={a.gift} className="bg-violet-deep py-16 text-cream md:py-20">
      <div className="wrap flex flex-wrap items-center justify-between gap-7">
        <div className="flex min-w-0 flex-[1_1_420px] items-center gap-6">
          <img src="/ornamento-claro.png" alt="" aria-hidden="true" width={190} height={105} className="hidden w-[88px] shrink-0 sm:block" />
          <div>
            <h2 className="caps text-[1.9rem] leading-[1.1] text-cream md:text-[2.5rem]">{t.title}</h2>
            <p className="mt-2 text-cream/85">{t.text}</p>
          </div>
        </div>
        <a href={waLink(t.msg)} className="btn-light">
          {t.cta}
        </a>
      </div>
    </section>
  );
};

export default Regalo;
