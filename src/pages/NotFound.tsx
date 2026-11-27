import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import SEO from "@/components/SEO";
import { href, useLang, usePick } from "@/i18n";

const T = {
  es: { title: "Página no encontrada", text: "Esta página no existe o ha cambiado de sitio.", back: "Volver al inicio" },
  ca: { title: "Pàgina no trobada", text: "Aquesta pàgina no existeix o ha canviat de lloc.", back: "Tornar a l'inici" },
};

const NotFound = () => {
  const t = usePick()(T);
  const lang = useLang();
  return (
    <>
      <SEO title={`${t.title} | Ataraxia`} description={t.text} noindex />
      <Header />
      <main className="wrap flex min-h-[60vh] flex-col items-center justify-center gap-5 py-24 text-center">
        <img src="/ornamento.png" alt="" aria-hidden="true" width={190} height={105} className="w-24 opacity-70" />
        <h1 className="text-[2.6rem] leading-tight md:text-[3.5rem]">{t.title}</h1>
        <p>{t.text}</p>
        <Link to={href("home", lang)} className="btn-primary">
          {t.back}
        </Link>
      </main>
      <Footer />
      <MobileBar />
    </>
  );
};

export default NotFound;
