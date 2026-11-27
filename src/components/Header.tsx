import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { LANGS, LANG_LABEL, LANG_SHORT, href, useAnchors, useCommon, useLang, usePage } from "@/i18n";
import { WA_HELLO, waLink } from "@/lib/site";
import Mariposas from "./Mariposas";

/**
 * Cabecera fija con el logo en el centro y las secciones a los lados (como la referencia).
 * Móvil y tablet: logo a la izquierda y menú desplegable.
 */
const Header = () => {
  const c = useCommon();
  const a = useAnchors();
  const lang = useLang();
  const page = usePage();
  const [open, setOpen] = useState(false);
  const here = page === "notFound" ? "home" : page;

  // Cerrar el menú con Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const left = [
    { label: c.masajes, to: href("masajes", lang) },
    { label: c.holisticas, to: href("holisticas", lang) },
    { label: c.retiros, to: href("retiros", lang) },
  ];
  const right = [
    { label: c.about, to: href("home", lang, a.about) },
    { label: c.hours, to: href("home", lang, a.visit) },
  ];
  const navLink = "whitespace-nowrap font-body text-[12px] font-medium uppercase tracking-[0.14em] text-violet no-underline hover:text-violet-deep";

  const LangSwitch = ({ className = "" }: { className?: string }) => (
    <div className={`flex items-center text-[12px] tracking-[0.12em] ${className}`} aria-label={c.language}>
      {LANGS.map((l) =>
        l === lang ? (
          <span key={l} className="inline-flex h-11 min-w-10 items-center justify-center font-medium text-violet-ink" aria-current="true">
            {LANG_SHORT[l]}
          </span>
        ) : (
          <Link
            key={l}
            to={href(here, l)}
            hrefLang={l}
            lang={l}
            title={LANG_LABEL[l]}
            className="inline-flex h-11 min-w-10 items-center justify-center text-violet-muted no-underline hover:text-violet"
            onClick={() => setOpen(false)}
          >
            {LANG_SHORT[l]}
          </Link>
        ),
      )}
    </div>
  );

  // Páginas con foto oscura arriba: mariposas claras; en el resto, violetas
  const darkTop = page === "home" || page === "masajes" || page === "holisticas" || page === "retiros";

  return (
    <>
    <Mariposas tone={darkTop ? "clara" : "violeta"} />
    <header className="sticky top-0 z-30 border-b border-lavender-line bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/85">
      {/* Escritorio: secciones · logo · secciones */}
      <div className="wrap hidden grid-cols-[1fr_auto_1fr] items-center gap-8 py-2 xl:grid">
        <nav className="flex items-center justify-start gap-7" aria-label="Principal">
          {left.map((l) => (
            <Link key={l.to} to={l.to} className={navLink}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link to={href("home", lang)} aria-label={c.goHome}>
          <img src="/logo.png" alt="Ataraxia, Centre de Teràpies Alternatives" width={480} height={221} className="h-[60px] w-auto" />
        </Link>
        <nav className="flex items-center justify-end gap-7" aria-label="Secundaria">
          {right.map((l) => (
            <Link key={l.to} to={l.to} className={navLink}>
              {l.label}
            </Link>
          ))}
          <a href={waLink(WA_HELLO[lang])} className={navLink}>
            {c.book}
          </a>
          <LangSwitch className="-mr-2" />
        </nav>
      </div>

      {/* Móvil, tablet y portátil pequeño */}
      <div className="wrap flex items-center justify-between gap-4 py-2 xl:hidden">
        <Link to={href("home", lang)} aria-label={c.goHome} onClick={() => setOpen(false)}>
          <img src="/logo.png" alt="Ataraxia, Centre de Teràpies Alternatives" width={480} height={221} className="h-[50px] w-auto" />
        </Link>
        <div className="flex items-center gap-2">
        <a href={waLink(WA_HELLO[lang])} className="btn-outline hidden min-h-[40px] px-4 py-2 sm:inline-flex">
          {c.book}
        </a>
        <button
          type="button"
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-violet-ink"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? c.closeMenu : c.openMenu}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={24} strokeWidth={1.25} /> : <Menu size={24} strokeWidth={1.25} />}
        </button>
        </div>
      </div>

      {/* Menú móvil: se despliega bajo la cabecera, sin salirse de la pantalla */}
      <div id="menu-movil" hidden={!open} className="border-t border-lavender-line bg-cream xl:hidden">
        <nav className="wrap flex flex-col py-3" aria-label="Principal">
          {[...left, ...right].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="caps flex min-h-[52px] items-center border-b border-lavender-line text-[1.45rem] text-violet-ink no-underline"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <div className="flex items-center justify-between gap-4 pt-4">
            <LangSwitch className="-ml-3" />
            <a href={waLink(WA_HELLO[lang])} className="btn-primary" onClick={() => setOpen(false)}>
              {c.book}
            </a>
          </div>
        </nav>
      </div>
    </header>
    </>
  );
};

export default Header;
