import { MessageCircle, Sparkles, CalendarHeart } from "lucide-react";
import { useAnchors, useLang, usePick } from "@/i18n";
import { WA_HELLO, waLink } from "@/lib/site";

const T = {
  es: {
    eyebrow: "Así de fácil",
    title: "Cómo pedir tu cita",
    steps: [
      { h: "Elige", p: "Mira las propuestas y quédate con la que te llame. Si dudas, no pasa nada." },
      { h: "Escríbenos", p: "Mándanos un WhatsApp o llámanos. Te ayudamos a elegir y buscamos un hueco." },
      { h: "Ven a tu sesión", p: "Llega unos minutos antes, con ropa cómoda. Del resto nos ocupamos nosotros." },
    ],
    cta: "Escribir por WhatsApp",
  },
  ca: {
    eyebrow: "Així de fàcil",
    title: "Com demanar la teva cita",
    steps: [
      { h: "Tria", p: "Mira les propostes i queda't amb la que et cridi. Si dubtes, no passa res." },
      { h: "Escriu-nos", p: "Envia'ns un WhatsApp o truca'ns. T'ajudem a triar i busquem un forat." },
      { h: "Vine a la sessió", p: "Arriba uns minuts abans, amb roba còmoda. De la resta ens n'encarreguem nosaltres." },
    ],
    cta: "Escriure per WhatsApp",
  },
};

const ICONS = [Sparkles, MessageCircle, CalendarHeart];

/** Tres pasos para que quede claro cómo se reserva (sin sistema de reservas: por WhatsApp o teléfono). */
const ComoFunciona = () => {
  const t = usePick()(T);
  const a = useAnchors();
  const lang = useLang();
  return (
    <section id={a.how} className="bg-lavender py-20 md:py-24">
      <div className="wrap">
        <div className="text-center">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="h2">{t.title}</h2>
        </div>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {t.steps.map((s, i) => {
            const Icon = ICONS[i];
            return (
              <li key={s.h} className="flex flex-col items-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-violet/40 text-violet">
                  <Icon size={22} strokeWidth={1.25} aria-hidden="true" />
                </span>
                <span className="mt-4 text-[12px] font-medium uppercase tracking-[0.2em] text-violet">{`0${i + 1}`}</span>
                <h3 className="caps mt-1 text-[1.6rem]">{s.h}</h3>
                <p className="mt-2 max-w-[300px] text-violet-soft">{s.p}</p>
              </li>
            );
          })}
        </ol>
        <div className="mt-12 text-center">
          <a href={waLink(WA_HELLO[lang])} className="btn-primary">
            {t.cta}
          </a>
        </div>
      </div>
    </section>
  );
};

export default ComoFunciona;
