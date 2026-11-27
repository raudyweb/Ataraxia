import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import MobileBar from "./MobileBar";
import SEO from "./SEO";
import { SERVICES, href, useCommon, useLang, usePick, type ServiceKey } from "@/i18n";
import { WA_HELLO, breadcrumb, businessSchema, waLink } from "@/lib/site";
import { FOTOS, imgAt, imgSet, ogImage } from "@/config/fotos";

const T = {
  es: {
    unsureTitle: "¿No sabes cuál elegir?",
    unsureText: "Escríbenos, cuéntanos cómo estás y te recomendamos lo que mejor te puede ir.",
    unsureCta: "Pedir consejo por WhatsApp",
    others: "Otras propuestas",
  },
  ca: {
    unsureTitle: "No saps quina triar?",
    unsureText: "Escriu-nos, explica'ns com estàs i et recomanem el que millor et pot anar.",
    unsureCta: "Demanar consell per WhatsApp",
    others: "Altres propostes",
  },
};

/**
 * Plantilla de las páginas de cada propuesta: foto grande con el título, introducción,
 * contenido (las terapias o los talleres), ayuda para elegir y enlaces a las otras propuestas.
 */
const ServicePage = ({
  page,
  seoTitle,
  seoDescription,
  eyebrow,
  intro,
  children,
}: {
  page: ServiceKey;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  intro: string;
  children: ReactNode;
}) => {
  const t = usePick()(T);
  const c = useCommon();
  const lang = useLang();
  const others = SERVICES.filter((s) => s !== page);
  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDescription}
        image={ogImage(FOTOS[page])}
        jsonLd={[businessSchema, breadcrumb([{ name: "Ataraxia", path: href("home", lang) }, { name: c[page], path: href(page, lang) }])]}
      />
      <Header />
      <main>
        {/* Cabecera con foto */}
        <section className="relative isolate flex min-h-[380px] items-end overflow-hidden bg-violet-deep md:min-h-[460px]">
          <img
            src={imgAt(FOTOS[page], 1800)}
            srcSet={imgSet(FOTOS[page])}
            sizes="100vw"
            alt=""
            fetchPriority="high"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#2A2346]/80 via-[#2A2346]/35 to-[#2A2346]/20" aria-hidden="true" />
          <div className="wrap pb-12 pt-24 md:pb-16">
            <nav aria-label="Ruta" className="mb-4 text-[12px] uppercase tracking-[0.16em] text-cream/80">
              <Link to={href("home", lang)} className="text-cream/80 no-underline hover:text-cream">
                {c.home}
              </Link>{" "}
              <span aria-hidden="true">/</span> <span className="text-cream">{c[page]}</span>
            </nav>
            <h1 className="caps text-[2.6rem] leading-[1.05] text-cream md:text-[4rem]">{c[page]}</h1>
          </div>
        </section>

        {/* Introducción */}
        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-[640px] px-6 text-center">
            <p className="eyebrow">{eyebrow}</p>
            <p className="font-display text-[1.6rem] font-light leading-snug text-violet-ink md:text-[1.9rem]">{intro}</p>
          </div>
        </section>

        {children}

        {/* Ayuda para elegir */}
        <section className="bg-violet-deep py-16 text-cream md:py-20">
          <div className="wrap flex flex-col items-center text-center">
            <img src="/ornamento-claro.png" alt="" aria-hidden="true" width={102} height={62} className="mb-5 w-[84px]" />
            <h2 className="caps text-[2rem] leading-tight text-cream md:text-[2.6rem]">{t.unsureTitle}</h2>
            <p className="mt-3 max-w-[460px] text-cream/85">{t.unsureText}</p>
            <a href={waLink(WA_HELLO[lang])} className="btn-light mt-8">
              {t.unsureCta}
            </a>
          </div>
        </section>

        {/* Otras propuestas */}
        <section className="py-16 md:py-20">
          <div className="wrap">
            <h2 className="h2 mb-8 text-center">{t.others}</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {others.map((o) => (
                <Link
                  key={o}
                  to={href(o, lang)}
                  className="group relative isolate flex min-h-[160px] items-end overflow-hidden rounded-[4px] bg-violet-deep p-6 no-underline"
                >
                  <img
                    src={imgAt(FOTOS[o], 900)}
                    srcSet={imgSet(FOTOS[o])}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#2A2346]/75 to-[#2A2346]/10" aria-hidden="true" />
                  <span className="caps text-[1.6rem] leading-none text-cream">{c[o]}</span>
                  <span aria-hidden="true" className="ml-auto text-cream transition-transform duration-200 ease-out group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileBar />
    </>
  );
};

export default ServicePage;
