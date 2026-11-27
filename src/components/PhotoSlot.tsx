import { cn } from "@/lib/utils";
import { useCommon } from "@/i18n";

/**
 * Foto real del centro o, mientras no la tengamos, un hueco lavanda con el adorno del logo.
 * TODO: sustituir cada hueco por la foto real (WebP ≤ 200 KB en public/img/).
 */
const PhotoSlot = ({
  src,
  alt,
  label,
  className,
  tone = "mid",
}: {
  src?: string;
  alt: string;
  /** Qué foto falta (solo se ve mientras no hay foto). */
  label: string;
  className?: string;
  tone?: "mid" | "light";
}) => {
  const c = useCommon();
  if (src) {
    return <img src={src} alt={alt} loading="lazy" decoding="async" className={cn("object-cover", className)} />;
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
      <img src="/ornamento.png" alt="" aria-hidden="true" width={190} height={105} className="w-20 opacity-60" />
      <span>
        {c.photoPending} · {label}
      </span>
    </div>
  );
};

export default PhotoSlot;
