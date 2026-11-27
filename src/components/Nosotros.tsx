import { useAnchors, usePick } from "@/i18n";
import PhotoSlot from "./PhotoSlot";

/**
 * TODO (Graciela): revisar este texto (años de experiencia, formación, nombres del equipo)
 * y mandar una foto suya en el centro.
 */
const T = {
  es: {
    eyebrow: "Quiénes somos",
    title: "Ataraxia: un espacio para volver a la calma",
    text: "Graciela Sánchez creó Ataraxia en Sant Boi para ofrecer terapias que cuidan el cuerpo y las emociones. Trabaja el masaje energético y zen, y la acompaña un equipo de sonoterapeutas, maestros de Reiki Usui y terapeutas de PNL y flores de Bach.",
    photo: "Graciela en el centro",
    photoAlt: "Graciela Sánchez, fundadora de Ataraxia",
  },
  ca: {
    eyebrow: "Qui som",
    title: "Ataraxia: un espai per tornar a la calma",
    text: "La Graciela Sánchez va crear Ataraxia a Sant Boi per oferir teràpies que cuiden el cos i les emocions. Treballa el massatge energètic i zen, i l'acompanya un equip de sonoterapeutes, mestres de Reiki Usui i terapeutes de PNL i flors de Bach.",
    photo: "la Graciela al centre",
    photoAlt: "Graciela Sánchez, fundadora d'Ataraxia",
  },
};

const Nosotros = () => {
  const t = usePick()(T);
  const a = useAnchors();
  return (
    <section id={a.about} className="py-20 md:py-24">
      <div className="wrap flex flex-wrap items-center gap-12 md:gap-14">
        <PhotoSlot
          label={t.photo}
          alt={t.photoAlt}
          tone="light"
          className="h-[380px] min-w-0 flex-[1_1_320px] rounded-[24px_24px_200px_200px] md:h-[420px]"
        />
        <div className="min-w-0 flex-[1_1_440px]">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="h2">{t.title}</h2>
          <p className="mt-4">{t.text}</p>
        </div>
      </div>
    </section>
  );
};

export default Nosotros;
