import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import SEO from "@/components/SEO";
import { LEGAL_OWNER, LEGAL_UPDATED } from "@/config/legal";
import { useLang } from "@/i18n";
import { LEGAL, PENDING, UPDATED_LABEL, type LegalDoc } from "./legal-i18n";

/** Sustituye {name}, {taxId}… por los datos de src/config/legal.ts, o "[pendiente]" si faltan. */
const fill = (text: string, pending: string) =>
  text.replace(/\{(\w+)\}/g, (_, key: keyof typeof LEGAL_OWNER) => LEGAL_OWNER[key] || pending);

/** Página legal (aviso legal, privacidad o cookies) en el idioma actual. */
const LegalPage = ({ doc }: { doc: LegalDoc }) => {
  const lang = useLang();
  const d = LEGAL[doc][lang];
  const pending = PENDING[lang];
  return (
    <>
      <SEO title={`${d.title} | Ataraxia`} description={d.intro} noindex />
      <Header />
      <main className="px-6 pb-24 pt-14 md:pt-20">
        <article className="mx-auto max-w-2xl">
          <h1 className="text-[2.6rem] leading-tight md:text-[3.25rem]">{d.title}</h1>
          <p className="mt-6">{d.intro}</p>
          {d.sections.map((s) => (
            <section key={s.h} className="mt-9">
              <h2 className="text-[1.6rem]">{s.h}</h2>
              {s.p.map((p) => (
                <p key={p} className="mt-2.5 text-[16px]">
                  {fill(p, pending)}
                </p>
              ))}
            </section>
          ))}
          <p className="mt-12 text-sm text-violet-muted">
            {UPDATED_LABEL[lang]}: {LEGAL_UPDATED}
          </p>
        </article>
      </main>
      <Footer />
      <MobileBar />
    </>
  );
};

export const LegalNotice = () => <LegalPage doc="legal" />;
export const PrivacyPolicy = () => <LegalPage doc="privacy" />;
export const CookiePolicy = () => <LegalPage doc="cookies" />;
