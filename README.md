# Paulo Cesar · Portfolio

Personal site of **Paulo Cesar**, Full-stack Developer (front-end focus) & Growth Engineer based in Brazil (UTC-3), open to remote work.

**Live:** https://portfolio-paulo-nine.vercel.app · available in [English](https://portfolio-paulo-nine.vercel.app/en), [Português](https://portfolio-paulo-nine.vercel.app/pt) and [Español](https://portfolio-paulo-nine.vercel.app/es)

The site is one long scroll of "scenes": a 3D laptop hero, a horizontal track of case studies, a changelog of my career, a keyboard of tools, a recruiter FAQ you can type into like a terminal, a retro TV with the classes I teach and the clients I work with, and a contact section. Each project has its own page with screenshots.

## Stack

- **Next.js 16** (App Router, static generation) · **React 19** · **TypeScript**
- Plain CSS: global design tokens plus one stylesheet per scene
- **Lenis** for smooth scroll and **Three.js** for the hero laptop, loaded on demand
- **Vitest** for unit tests
- Runtime dependencies are limited to `next`, `react`, `react-dom`, `lenis` and `three`

## How it is built

- **Three languages from one source.** Routes are `/en`, `/pt` and `/es` (plus `/{locale}/projects/{slug}`). `/` redirects using `Accept-Language`. Every visible string lives in a typed dictionary (`src/i18n/dictionaries`) or a typed content file (`src/content`) with a field per language; components hold no copy. A test fails if a key is missing or a phrase was left untranslated.
- **One scroll engine.** All scenes register with a single `requestAnimationFrame` loop (`src/motion/engine.ts`). The loop reads the scroll position only after a scroll event or a resize, so other animations never force a layout on every frame. Each scene turns scroll progress into styles in its own `update`.
- **Server HTML first.** Every section's text is in the static HTML. Reveal animations only apply under `html.js`, which an inline script sets before first paint, so the page is fully readable with JavaScript disabled or slow.
- **Reduced motion respected.** With `prefers-reduced-motion: reduce` there is no boot screen, no smooth scroll, no pinned or horizontal tracks and no TV static.
- **3D only where it pays off.** The WebGL laptop loads on desktop with WebGL2, after first paint. Phones get a static render of the same model, and the WebGL capability check does not even run there.
- **Boot screen.** Desktop only, first visit per session, about 1.2 s, skippable with a click or any key.

## Quality checks

- `npm test` runs the unit tests: content facts, translations, scroll engine, environment detection, CV data.
- `node scripts/check-html.mjs` runs against a production server (`npm run build && npx next start -p 3123`). It fails if a section or its heading is missing from the server HTML, or if Portuguese text shows up on an English or Spanish page.
- Lighthouse (mobile, local run): Accessibility 100 · Best Practices 100 · SEO 100.

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm test
npm run build && npm start
```

On Vercel the public URL is read from `VERCEL_PROJECT_PRODUCTION_URL`; set `NEXT_PUBLIC_SITE_URL` to override it (for example with a custom domain). For the CV header link, run `PORTFOLIO_URL=https://your-domain npm run cv`.

## CV

The CVs under `public/cv/` are generated from `cv/data.{en,pt,es}.json` and the template `cv/cv.html`:

```bash
npm run cv         # needs Microsoft Edge; set EDGE_PATH if it is not in the default location
```

## Contact

- LinkedIn: https://www.linkedin.com/in/paulo-cesar-techmkt/
- GitHub: https://github.com/paulocesardev8

Visual identity reused from my company site, [Sintonia Solutions](https://sintoniasolutions.com.br).
