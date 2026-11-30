import ServicePage from "@/components/ServicePage";
import TerapiaList from "@/components/TerapiaList";
import { usePick } from "@/i18n";
import { TERAPIAS } from "@/config/terapias";

const T = {
  es: {
    seoTitle: "Reiki, sonoterapia y flores de Bach en Sant Boi | Ataraxia",
    seoDescription:
      "Reiki Usui, sonoterapia con cuencos, flores de Bach y acompañamiento emocional en Sant Boi de Llobregat. Pide cita por WhatsApp.",
    eyebrow: "Terapias holísticas",
    intro: "Terapias suaves para calmar la mente, ordenar lo que sientes y conectar con tu interior.",
  },
  ca: {
    seoTitle: "Reiki, sonoteràpia i flors de Bach a Sant Boi | Ataraxia",
    seoDescription:
      "Reiki Usui, sonoteràpia amb bols, flors de Bach i acompanyament emocional a Sant Boi de Llobregat. Demana cita per WhatsApp.",
    eyebrow: "Teràpies holístiques",
    intro: "Teràpies suaus per calmar la ment, ordenar el que sents i connectar amb el teu interior.",
  },
};

const Holisticas = () => {
  const t = usePick()(T);
  return (
    <ServicePage page="holisticas" seoTitle={t.seoTitle} seoDescription={t.seoDescription} eyebrow={t.eyebrow} intro={t.intro}>
      <TerapiaList items={TERAPIAS.filter((x) => x.group === "holisticas")} />
    </ServicePage>
  );
};

export default Holisticas;
