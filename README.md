# urologodrcano.com.mx — rediseño en React + Tailwind

Rehacer desde cero de https://urologodrcano.com.mx/ (Dr. Vicente E. Cano Pérez, urólogo en Mérida).

**Stack:** Vite 8 · React 19 · TypeScript · Tailwind CSS v4 · Motion (`motion/react`) · lucide-react
**Diseño:** mobile first, paleta morada de la marca (`#9822E6`), fuentes Rubik + Open Sans (como el original).

## Empezar (en la terminal de tu MacBook, dentro de esta carpeta)

```bash
pnpm install        # instala dependencias nuevas (motion, lucide-react, fuentes, etc.)
pnpm assets         # descarga logo e imágenes originales a public/images
pnpm dev            # servidor de desarrollo
```

> Si no corres `pnpm assets`, el sitio igual funciona: cada imagen cae al archivo original
> del sitio viejo (`Img` → `fallback`). Corre el script para que queden locales.

## Blog

Rutas: `/blog` (listado con búsqueda y filtros por tema) y `/blog/:slug` (artículo). El contenido está en `src/data/blog.ts`.
El blog original solo publica título, imagen y extracto de cada entrada (sus enlaces "Leer más" no funcionan), así que eso es lo que está cargado.
Para publicar un artículo completo, agrega el campo `body` a la entrada (bloques `h2`, `p`, `ul`): aparecen el texto, el índice lateral y el tiempo de lectura.
Para producción, configura el hosting con reescritura SPA (todas las rutas sirven `index.html`).

## Procedimientos

Rutas: `/procedimientos` (índice) y `/procedimientos/:slug` (una página por cirugía del menú «Procedimientos» y «Otras cirugías»).
Todo el contenido está en `src/data/procedures.ts`; las ilustraciones son SVG propios en `src/components/procedures/Plate.tsx`.
Los textos son información general adaptada de MedlinePlus (NIH): **el Dr. Cano debe revisarlos antes de publicar**.
Para agregar un procedimiento: nueva entrada en `PROCEDURES` (y, si hace falta, una escena nueva en `Plate.tsx`).

## SEO y dominio

- El dominio oficial está en `src/data/routes.ts` (`SITE_URL`) y, escrito a mano, en `index.html` y `public/robots.txt`.
- `sitemap.xml` y `llms.txt` se generan en cada `pnpm build` (`seo-files.ts`). Una ruta nueva se agrega a `PAGES` en `src/data/routes.ts`; los procedimientos y artículos entran solos.

## Estructura

```
src/
  data/site.ts            ← TODO el contenido (textos, FAQ, contacto, imágenes)
  components/             ← Header, Hero, Credentials, Surgeries, Conditions,
                            Doctor, Testimonials, Urgent, Location, Faq, Footer, WhatsAppFab
  components/ui/          ← Img, Reveal, BorderBeam, CountUp, Button, SectionHeading, RichText
  index.css               ← tema Tailwind (colores, fuentes, animaciones)
scripts/download-assets.sh
```

## Herramientas de agentes (instalar en tu MacBook)

```bash
# Claude Code — Elephant-Goldfish Model (Google)
claude plugin marketplace add google/elephant-goldfish-model
claude plugin install egm@egm

# Claude Code — Superpowers
claude plugin install superpowers@claude-plugins-official

# Modern Web Guidance (Chrome team) — asistente interactivo
npx modern-web-guidance@latest install

# Antigravity — EGM
agy plugin install https://github.com/google/elephant-goldfish-model

# Skill find-skills (global; ya está instalada a nivel de este proyecto en .claude/skills)
npx skills add https://github.com/vercel-labs/skills --skill find-skills -g -a claude-code -y
```

## Créditos de componentes

- `BorderBeam` y la idea de contador animado: adaptados de [VengeanceUI](https://github.com/Ashutoshx7/VengeanceUI) (MIT).
- Animaciones con [`motion`](https://motion.dev), la misma base que usa Animate UI.
