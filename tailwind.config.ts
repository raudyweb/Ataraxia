import type { Config } from "tailwindcss";

/** Colores de Ataraxia (sacados de su logo y de su Instagram). Predomina el violeta. */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Títulos: serif fina, eco de las mayúsculas del logo
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        // Texto: sans clara y tranquila
        body: ["Jost", "system-ui", "sans-serif"],
      },
      colors: {
        cream: "#FAF8F3", // fondo
        violet: {
          DEFAULT: "#5E4F94", // botones, enlaces, estrellas, etiquetas
          deep: "#3F3566", // pie, fechas
          ink: "#2A2346", // títulos
          text: "#2E2A44", // texto
          muted: "#625C7A", // texto secundario (contraste AA sobre crema y lavanda)
          soft: "#4A4466",
        },
        lavender: {
          DEFAULT: "#EEEAF7", // fondos de sección
          mid: "#D9D1EE", // banda regalo, huecos de foto
          light: "#E3DEF1",
          line: "#E2DCF2", // bordes
        },
        teal: "#2E5452", // color del logo original
      },
    },
  },
  plugins: [],
} satisfies Config;
