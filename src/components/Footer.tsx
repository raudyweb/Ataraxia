import { Link } from "react-router-dom";
import { href, useCommon, useLang } from "@/i18n";
import { BUSINESS, WA_HELLO, telLink, waLink } from "@/lib/site";

const Footer = () => {
  const c = useCommon();
  const lang = useLang();
  const year = new Date().getFullYear();
  const link = "text-cream no-underline hover:text-lavender-mid hover:underline";
  return (
    <footer className="bg-violet-deep pb-28 pt-14 text-lavender lg:pb-8">
      <div className="wrap flex flex-wrap justify-between gap-8">
        <img src="/logo-claro.png" alt="Ataraxia" width={480} height={221} className="h-[84px] w-auto" loading="lazy" />
        <address className="flex flex-col gap-1.5 text-[15px] not-italic">
          <span>{BUSINESS.street}</span>
          <span>
            {BUSINESS.postalCode} {BUSINESS.city}
          </span>
          <a href={telLink} className={link}>
            {BUSINESS.phoneDisplay}
          </a>
        </address>
        <div className="flex flex-col gap-1.5 text-[15px]">
          <a href={waLink(WA_HELLO[lang])} className={link}>
            WhatsApp
          </a>
          <a href={BUSINESS.instagram} className={link} target="_blank" rel="noopener">
            Instagram @santeataraxia
          </a>
          <a href={BUSINESS.facebook} className={link} target="_blank" rel="noopener">
            Facebook
          </a>
        </div>
        <div className="flex flex-col gap-1.5 text-[15px]">
          <Link to={href("legal", lang)} className={link}>
            {c.legal}
          </Link>
          <Link to={href("privacy", lang)} className={link}>
            {c.privacy}
          </Link>
          <Link to={href("cookies", lang)} className={link}>
            {c.cookies}
          </Link>
        </div>
      </div>
      <p className="wrap mt-9 text-[13px] text-lavender-mid">
        {c.wellbeing} © {year} Ataraxia
      </p>
    </footer>
  );
};

export default Footer;
