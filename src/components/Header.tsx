import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { LANGS, LANG_LABEL, LANG_SHORT, href, useAnchors, useCommon, useLang, usePage } from "@/i18n";
import { WA_HELLO, waLink } from "@/lib/site";

/** Cabecera fija: logo, secciones, idioma y "Pedir cita". En móvil, menú desplegable. */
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

  const links = [
    { label: c.therapies, to: href("home", lang, a.therapies) },
    { label: c.workshops, to: href("home", lang, a.workshops) },
    { label: c.rooms, to: href("home", lang, a.rooms) },
    { label: c.about, to: href("home", lang, a.about) },
    { label: c.hours, to: href("home", lang, a.visit) },
  ];

  const LangSwitch = ({ className = "" }: { className?: string }) => (
    <div className={`flex items-center gap-1 text-sm ${className}`} aria-label={c.language}>
      {LANGS.map((l) =>
        l === lang ? (
          <span key={l} className="inline-flex h-11 min-w-11 items-center justify-center font-medium text-violet-ink" aria-current="true">
            {LANG_SHORT[l]}
          </span>
        ) : (
          <Link
            key={l}
            to={href(here, l)}
            hrefLang={l}
            lang={l}
            title={LANG_LABEL[l]}
            className="inline-flex h-11 min-w-11 items-center justify-center text-violet-muted no-underline hover:text-violet"
            onClick={() => setOpen(false)}
          >
            {LANG_SHORT[l]}
          </Link>
        ),
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-30 border-b border-lavender-line bg-cream/95 backdrop-blur supports-[backdrop-filter]:bg-cream/85">
      <div className="wrap flex items-center justify-between gap-4 py-2.5">
        <Link to={href("home", lang)} aria-label={c.goHome} className="shrink-0" onClick={() => setOpen(false)}>
          <img src="/logo.png" alt="Ataraxia, Centre de Teràpies Alternatives" width={610} height={315} className="h-[52px] w-auto md:h-[62px]" />
        </Link>

        <nav className="hidden items-center gap-6 text-[15px] lg:flex" aria-label="Principal">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="no-underline">
              {l.label}
            </Link>
          ))}
          <LangSwitch />
          <a href={waLink(WA_HELLO[lang])} className="btn-primary min-h-[44px] px-5 py-2.5 text-[15px]">
            {c.book}
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-violet-ink lg:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? c.closeMenu : c.openMenu}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Menú móvil: se despliega bajo la cabecera, sin salirse de la pantalla */}
      <div id="menu-movil" hidden={!open} className="border-t border-lavender-line bg-cream lg:hidden">
        <nav className="wrap flex flex-col py-3" aria-label="Principal">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="flex min-h-[48px] items-center border-b border-lavender-line font-display text-2xl text-violet-ink no-underline"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <div className="flex items-center justify-between gap-4 pt-3">
            <LangSwitch className="-ml-3" />
            <a href={waLink(WA_HELLO[lang])} className="btn-primary" onClick={() => setOpen(false)}>
              {c.book}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
