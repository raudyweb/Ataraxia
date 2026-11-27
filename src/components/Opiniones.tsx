import { useAnchors, usePick } from "@/i18n";
import { GOOGLE_RATING, GOOGLE_REVIEWS_URL, GOOGLE_WRITE_REVIEW_URL } from "@/lib/site";
import { RESENAS } from "@/config/resenas";

const T = {
  es: {
    eyebrow: "Opiniones",
    title: (r: string) => (r ? `${r} en Google` : "Lo que dicen de nosotros"),
    text: "Cada reseña nos ayuda a que más gente encuentre un rato de calma.",
    all: "Ver todas en Google",
    write: "Deja tu reseña",
  },
  ca: {
    eyebrow: "Opinions",
    title: (r: string) => (r ? `${r} a Google` : "El que diuen de nosaltres"),
    text: "Cada ressenya ens ajuda que més gent trobi una estona de calma.",
    all: "Veure-les totes a Google",
    write: "Deixa la teva ressenya",
  },
};

const Opiniones = () => {
  const t = usePick()(T);
  const a = useAnchors();
  return (
    <section id={a.reviews} className="bg-lavender py-20 md:py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="h2">{t.title(GOOGLE_RATING)}</h2>
            {RESENAS.length === 0 && <p className="mt-3 max-w-[520px]">{t.text}</p>}
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={GOOGLE_REVIEWS_URL} className="btn-primary" target="_blank" rel="noopener">
              {t.all}
            </a>
            {GOOGLE_WRITE_REVIEW_URL && (
              <a href={GOOGLE_WRITE_REVIEW_URL} className="btn-outline" target="_blank" rel="noopener">
                {t.write}
              </a>
            )}
          </div>
        </div>
        {RESENAS.length > 0 && (
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {RESENAS.map((r) => (
              <figure key={r.name + r.text.slice(0, 12)} className="m-0 rounded-[20px] bg-cream p-7">
                <div className="tracking-[0.1em] text-violet" aria-label="5/5">
                  ★★★★★
                </div>
                <blockquote className="mb-4 mt-3 font-display text-[1.45rem] leading-snug text-violet-ink">{r.text}</blockquote>
                <figcaption className="text-[15px] text-violet-muted">{r.name} · Google</figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Opiniones;
