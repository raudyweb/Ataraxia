import { useCommon, useLang } from "@/i18n";
import { BUSINESS, WA_HELLO, telLink, waLink } from "@/lib/site";

/** Barra fija en móvil y tablet: WhatsApp · Llamar · Llegar. El pie deja hueco para que no lo tape. */
const MobileBar = () => {
  const c = useCommon();
  const lang = useLang();
  return (
    <nav
      aria-label={c.book}
      className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-lavender-line bg-cream px-3 pt-2.5 lg:hidden"
      style={{ paddingBottom: "max(10px, env(safe-area-inset-bottom))" }}
    >
      <a href={waLink(WA_HELLO[lang])} className="btn-primary min-h-[48px] flex-[2] px-2 text-[15px]">
        WhatsApp
      </a>
      <a href={telLink} className="btn-outline min-h-[48px] flex-1 px-2 text-[15px]">
        {c.call}
      </a>
      <a href={BUSINESS.directions} className="btn-outline min-h-[48px] flex-1 px-2 text-[15px]" target="_blank" rel="noopener">
        {c.arrive}
      </a>
    </nav>
  );
};

export default MobileBar;
