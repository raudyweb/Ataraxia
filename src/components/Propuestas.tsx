import { useAnchors, usePick } from "@/i18n";
import { FOTOS } from "@/config/fotos";

const T = {
  es: {
    title: "Nuestras propuestas",
    items: ["Terapias y masajes", "Retiros y talleres", "Alquiler de salas"],
    pending: "Foto pendiente",
  },
  ca: {
    title: "Les nostres propostes",
    items: ["Teràpies i massatges", "Recessos i tallers", "Lloguer de sales"],
    pending: "Foto pendent",
  },
};

/** Franjas grandes que llevan a cada sección (como "Meine Angebote" de la referencia). */
const Propuestas = () => {
  const t = usePick()(T);
  const a = useAnchors();
  const franjas = [
    { to: a.therapies, photo: FOTOS.franjaTerapias, tone: "bg-violet-deep" },
    { to: a.workshops, photo: FOTOS.franjaTalleres, tone: "bg-violet" },
    { to: a.rooms, photo: FOTOS.franjaSalas, tone: "bg-[#7B6BA8]" },
  ];
  return (
    <section className="pb-20 md:pb-28">
      <div className="mx-auto w-full max-w-[920px] px-6">
        <h2 className="h2 mb-10 text-center text-violet">{t.title}</h2>
        <div className="flex flex-col gap-4">
          {franjas.map((f, i) => (
            <a
              key={f.to}
              href={`#${f.to}`}
              className={`group relative isolate flex h-[118px] items-end overflow-hidden rounded-[4px] p-6 no-underline md:h-[150px] md:p-8 ${f.tone}`}
            >
              {f.photo ? (
                <>
                  <img
                    src={f.photo}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#2A2346]/55 to-transparent" aria-hidden="true" />
                </>
              ) : (
                <span className="absolute right-5 top-4 text-[11px] uppercase tracking-[0.16em] text-cream/45">{t.pending}</span>
              )}
              <span className="caps text-[1.5rem] leading-none text-cream md:text-[1.9rem]">{t.items[i]}</span>
              <span
                aria-hidden="true"
                className="ml-auto text-cream/80 transition-transform duration-200 ease-out group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Propuestas;
