import ServicePage from "@/components/ServicePage";
import TerapiaList from "@/components/TerapiaList";
import { usePick } from "@/i18n";
import { TERAPIAS } from "@/config/terapias";

const T = {
  es: {
    seoTitle: "Masajes en Sant Boi de Llobregat | Ataraxia",
    seoDescription:
      "Masaje relajante, descontracturante, energético y zen, y reflexología podal en Sant Boi de Llobregat. Pide cita por WhatsApp.",
    eyebrow: "Masajes",
    intro: "Una hora para ti, con las manos de alguien que escucha a tu cuerpo. Elige el masaje que te pide hoy.",
  },
  ca: {
    seoTitle: "Massatges a Sant Boi de Llobregat | Ataraxia",
    seoDescription:
      "Massatge relaxant, descontracturant, energètic i zen, i reflexologia podal a Sant Boi de Llobregat. Demana cita per WhatsApp.",
    eyebrow: "Massatges",
    intro: "Una hora per a tu, amb les mans d'algú que escolta el teu cos. Tria el massatge que et demana avui.",
  },
};

const Masajes = () => {
  const t = usePick()(T);
  return (
    <ServicePage page="masajes" seoTitle={t.seoTitle} seoDescription={t.seoDescription} eyebrow={t.eyebrow} intro={t.intro}>
      <TerapiaList items={TERAPIAS.filter((x) => x.group === "masajes")} />
    </ServicePage>
  );
};

export default Masajes;
