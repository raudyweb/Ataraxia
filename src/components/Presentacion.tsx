import { useLang, usePick } from "@/i18n";
import { WA_HELLO, waLink } from "@/lib/site";
import { FOTOS } from "@/config/fotos";
import PhotoSlot from "./PhotoSlot";

const T = {
  es: {
    eyebrow: "Un espacio para reconectar",
    // "Conecta con tu interior": frase de su Instagram
    title: "Conecta con tu interior",
    text: "En Ataraxia te acompañamos con masajes, reiki, flores de Bach y sonoterapia, sin prisas y en un espacio tranquilo en Sant Boi. Un lugar para soltar, escuchar a tu cuerpo y sentirte en casa.",
    cta: "Reserva tu momento",
    photo: "detalle de una sesión",
    alt: "Detalle de una sesión en Ataraxia",
  },
  ca: {
    eyebrow: "Un espai per reconnectar",
    title: "Connecta amb el teu interior",
    text: "A Ataraxia t'acompanyem amb massatges, reiki, flors de Bach i sonoteràpia, sense presses i en un espai tranquil a Sant Boi. Un lloc per deixar anar, escoltar el teu cos i sentir-te com a casa.",
    cta: "Reserva el teu moment",
    photo: "detall d'una sessió",
    alt: "Detall d'una sessió a Ataraxia",
  },
};

/** Bloque de presentación: texto centrado a un lado y foto con esquinas muy redondeadas al otro. */
const Presentacion = () => {
  const t = usePick()(T);
  const lang = useLang();
  return (
    <section className="py-20 md:py-28">
      <div className="wrap grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div className="mx-auto flex max-w-[440px] flex-col items-center text-center">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="h2 text-violet">{t.title}</h2>
          <p className="mt-6 text-violet-soft">{t.text}</p>
          <a href={waLink(WA_HELLO[lang])} className="btn-outline mt-8">
            {t.cta}
          </a>
        </div>
        <PhotoSlot
          src={FOTOS.presentacion || undefined}
          alt={t.alt}
          label={t.photo}
          className="aspect-[5/4] w-full rounded-[36px] md:aspect-square"
        />
      </div>
    </section>
  );
};

export default Presentacion;
