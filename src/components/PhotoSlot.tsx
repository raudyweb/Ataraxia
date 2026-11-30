import { cn } from "@/lib/utils";
import { useCommon } from "@/i18n";
import { imgAt, imgSet } from "@/config/fotos";

/**
 * Foto o, mientras no la tengamos, un hueco lavanda con el adorno del logo.
 * Las fotos se ponen en src/config/fotos.ts.
 */
const PhotoSlot = ({
  src,
  alt,
  label,
  className,
  tone = "mid",
  sizes = "(min-width: 768px) 50vw, 100vw",
  eager = false,
}: {
  src?: string;
  alt: string;
  /** Qué foto falta (solo se ve mientras no hay foto). */
  label: string;
  className?: string;
  tone?: "mid" | "light";
  sizes?: string;
  eager?: boolean;
}) => {
  const c = useCommon();
  if (src) {
    return (
      <img
        src={imgAt(src, 1200)}
        srcSet={imgSet(src)}
        sizes={sizes}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cn("bg-lavender-mid object-cover", className)}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "flex flex-col items-center justify-center gap-3 px-6 text-center text-sm text-violet-soft",
        tone === "mid" ? "bg-lavender-mid" : "bg-lavender-light",
        className,
      )}
    >
      <img src="/ornamento.png" alt="" aria-hidden="true" width={102} height={62} className="w-20 opacity-60" />
      <span>
        {c.photoPending} · {label}
      </span>
    </div>
  );
};

export default PhotoSlot;
