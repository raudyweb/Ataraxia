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
    <section id={a.gift} className="bg-lavender-mid py-16 md:py-20">
      <div className="wrap flex flex-wrap items-center justify-between gap-7">
        <div className="flex min-w-0 flex-[1_1_420px] items-center gap-6">
          <img src="/ornamento.png" alt="" aria-hidden="true" width={190} height={105} className="hidden w-[88px] shrink-0 sm:block" />
          <div>
            <h2 className="text-[2rem] leading-[1.1] md:text-[2.75rem]">{t.title}</h2>
            <p className="mt-2">{t.text}</p>
          </div>
        </div>
        <a href={waLink(t.msg)} className="btn-primary">
          {t.cta}
        </a>
      </div>
    </section>
  );
};

export default Regalo;
