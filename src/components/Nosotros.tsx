import { useAnchors, useLang, usePick } from "@/i18n";
import { WA_HELLO, waLink } from "@/lib/site";
import { FOTOS } from "@/config/fotos";
import PhotoSlot from "./PhotoSlot";

/**
 * Graciela, como "Tamara Allig" en la referencia: retrato redondeado, nombre, oficio y texto.
 * TODO (Graciela): revisar este texto (años de experiencia, formación, nombres del equipo) y mandar su retrato.
 */
const T = {
  es: {
    eyebrow: "Quiénes somos",
    role: "Fundadora · Masaje energético y zen",
    text: "Graciela creó Ataraxia en Sant Boi para ofrecer un espacio donde parar y cuidarse, cuerpo y emociones. La acompaña un equipo de sonoterapeutas, maestros de Reiki Usui y terapeutas de PNL y flores de Bach.",
    cta: "Pide tu cita",
    photo: "retrato de Graciela",
    photoAlt: "Graciela Sánchez, fundadora de Ataraxia",
  },
  ca: {
    eyebrow: "Qui som",
    role: "Fundadora · Massatge energètic i zen",
    text: "La Graciela va crear Ataraxia a Sant Boi per oferir un espai on aturar-se i cuidar-se, cos i emocions. L'acompanya un equip de sonoterapeutes, mestres de Reiki Usui i terapeutes de PNL i flors de Bach.",
    cta: "Demana la teva cita",
    photo: "retrat de la Graciela",
    photoAlt: "Graciela Sánchez, fundadora d'Ataraxia",
  },
};

const Nosotros = () => {
  const t = usePick()(T);
  const a = useAnchors();
  const lang = useLang();
  return (
    <section id={a.about} className="py-20 md:py-28">
      <div className="wrap grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16">
        <PhotoSlot
          src={FOTOS.graciela || undefined}
          label={t.photo}
          alt={t.photoAlt}
          tone="light"
          className="mx-auto aspect-[4/5] w-full max-w-[420px] rounded-[36px]"
        />
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="h2">Graciela Sánchez</h2>
          <p className="mt-3 text-[12px] font-medium uppercase tracking-[0.16em] text-violet">{t.role}</p>
          <p className="mt-6 max-w-[520px] text-violet-soft">{t.text}</p>
          <a href={waLink(WA_HELLO[lang])} className="btn-outline mt-8">
            {t.cta}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Nosotros;
