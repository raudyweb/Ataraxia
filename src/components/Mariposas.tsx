import { useEffect, useState, type CSSProperties } from "react";

/**
 * Mariposas del logo que revolotean unos segundos al abrir la web y se desvanecen.
 * - Solo la primera vez en cada visita (sessionStorage): al cambiar de página no vuelven a salir.
 * - No tapan nada: sin clics (pointer-events: none) y ocultas a lectores de pantalla.
 * - Solo transform y opacity (animación CSS, suave aunque la página siga cargando).
 * - Con "reducir movimiento" activado solo aparecen y se desvanecen, sin volar.
 * - Se pintan después de cargar (no van en el HTML del prerender).
 */
const SEEN_KEY = "ataraxia-mariposas";
const TOTAL_MS = 6800;

type Vuelo = { left: string; top: string; dx: number; dy: number; size: number; delay: number; dur: number; flip?: boolean; o: number };

const VUELOS: Vuelo[] = [
  { left: "44%", top: "78%", dx: 70, dy: -320, size: 34, delay: 0, dur: 5400, o: 0.8 },
  { left: "12%", top: "68%", dx: 150, dy: -270, size: 28, delay: 250, dur: 5000, o: 0.7 },
  { left: "66%", top: "38%", dx: 100, dy: -180, size: 22, delay: 450, dur: 4400, o: 0.6 },
  { left: "80%", top: "64%", dx: -120, dy: -250, size: 26, delay: 700, dur: 4800, flip: true, o: 0.7 },
  { left: "26%", top: "40%", dx: -90, dy: -170, size: 20, delay: 1000, dur: 4200, flip: true, o: 0.55 },
];

const Mariposas = ({ tone = "clara" }: { tone?: "clara" | "violeta" }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Sin acceso a sessionStorage (modo privado estricto): se muestran igualmente
    }
    if (seen) return;
    setShow(true);
    const t = window.setTimeout(() => setShow(false), TOTAL_MS);
    return () => window.clearTimeout(t);
  }, []);

  if (!show) return null;
  const src = tone === "clara" ? "/mariposa-clara.png" : "/mariposa.png";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {VUELOS.map((v, i) => (
        <span
          key={i}
          className="mariposa-vuelo absolute block"
          style={
            {
              left: v.left,
              top: v.top,
              width: v.size,
              "--dx": `${v.dx}px`,
              "--dy": `${v.dy}px`,
              "--o": v.o,
              animationDuration: `${v.dur}ms`,
              animationDelay: `${v.delay}ms`,
            } as CSSProperties
          }
        >
          {/* Volteada si vuela hacia la izquierda */}
          <span className="block" style={v.flip ? { transform: "scaleX(-1)" } : undefined}>
            <img src={src} alt="" width={49} height={44} className="mariposa-aleteo block w-full" />
          </span>
        </span>
      ))}
    </div>
  );
};

export default Mariposas;
