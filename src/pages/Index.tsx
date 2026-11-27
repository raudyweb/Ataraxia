import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Presentacion from "@/components/Presentacion";
import Propuestas from "@/components/Propuestas";
import Terapias from "@/components/Terapias";
import Talleres from "@/components/Talleres";
import Salas from "@/components/Salas";
import Regalo from "@/components/Regalo";
import Nosotros from "@/components/Nosotros";
import Opiniones from "@/components/Opiniones";
import Visita from "@/components/Visita";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import SEO from "@/components/SEO";
import { usePick } from "@/i18n";
import { businessSchema } from "@/lib/site";

const T = {
  es: {
    title: "Ataraxia | Terapias alternativas en Sant Boi de Llobregat",
    description:
      "Masajes, reiki, flores de Bach y sonoterapia en Sant Boi de Llobregat. Retiros, talleres y alquiler de salas. Pide cita por WhatsApp.",
  },
  ca: {
    title: "Ataraxia | Teràpies alternatives a Sant Boi de Llobregat",
    description:
      "Massatges, reiki, flors de Bach i sonoteràpia a Sant Boi de Llobregat. Recessos, tallers i lloguer de sales. Demana cita per WhatsApp.",
  },
};

const Index = () => {
  const t = usePick()(T);
  return (
    <>
      <SEO title={t.title} description={t.description} jsonLd={businessSchema} />
      <Header />
      <main>
        <Hero />
        <Presentacion />
        <Propuestas />
        <Terapias />
        <Nosotros />
        <Talleres />
        <Salas />
        <Regalo />
        <Opiniones />
        <Visita />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
};

export default Index;
