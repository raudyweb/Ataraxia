# Ataraxia · Centre de Teràpies Alternatives (Sant Boi de Llobregat)

Web de Ataraxia hecha por Raudy Web. Vite + React + TypeScript + Tailwind, con prerender (un HTML por página e idioma).

- **Idiomas:** castellano (`/`) y catalán (`/ca`).
- **Publicación:** Cloudflare Pages · Build command `npm run build` · Output `dist`.
- **Citas:** por WhatsApp (mensaje ya escrito por terapia) o teléfono.

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| URL pública, teléfono, WhatsApp, dirección, redes, nota de Google | `src/lib/site.ts` |
| Horario | `src/lib/hours.ts` |
| Terapias (texto, foto, duración, precio) | `src/config/terapias.ts` |
| Retiros y talleres (fechas, fotos) | `src/config/talleres.ts` |
| Fotos (ahora provisionales de Unsplash) | `src/config/fotos.ts` |
| Reseñas destacadas | `src/config/resenas.ts` |
| Datos legales del titular | `src/config/legal.ts` |

Busca `TODO` para ver lo que falta por rellenar.

## Skills de diseño

`skills-lock.json` guarda las skills usadas (Emil Kowalski, Impeccable, Taste). Para restaurarlas: `npx skills experimental_install`.
