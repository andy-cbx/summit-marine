# summit-marine

Website for Summit Marine Refrigeration. A Vite 7 + React 18 single-page app with Tailwind 4, GSAP and Mapbox GL.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | `tsc -b && vite build` |
| `npm run deploy` | Builds (via `predeploy`) and publishes `dist/` with `gh-pages -d dist` |
| `npm run lint` | ESLint (includes Prettier as a rule) |
| `npm run preview` | Preview the build |
| `npx vitest` | Tests (jsdom, setup in `src/test/setup.ts`) |

`vite.config.ts` sets `base: './'` so the build works under the GitHub Pages sub-path.

## Environment

- `.env` holds `VITE_MAPBOX_ACCESS_TOKEN`, used by `src/features/map/map.tsx`. `VITE_` variables are inlined into the client bundle at build time.
- `.env` is git-ignored. Copy `.env.example` for local dev. Never commit it.
- Without a token the map shows a Google Maps link instead.

## Structure

- `src/app/`: root, provider, hooks.
- `src/routes/`: `home-route.tsx` (the single page).
- `src/pages/`: the single-page sections (landing, about, services overview, services and service cards, service experience, authorised brands, chat, hero filler).
- `src/features/`: `map` (Mapbox location map, loaded lazily when it nears the viewport), `infinite-scroll` (brand marquee).
- `src/widgets/`: layout (ScrollSmoother), modal.
- `src/shared/`: assets (images, brand logos, video), `lib/config` (contact details), `lib/constants` (styles), `lib/gsap-config.ts`, types, ui.
- `public/`: favicon, Apple touch icon, Open Graph image.

## Content and config

- Phone, email and address: `src/shared/lib/config/contact.ts`. Used by `shared/ui/contact-links`, the error screen and the map fallback.
- Map location: `COORDS` in `src/features/map/map.tsx`. Update it whenever the address changes.
- Map style: `MAP_STYLE` in the same file. Mapbox styles are private to the account that owns them, so the style and `VITE_MAPBOX_ACCESS_TOKEN` must come from the same Mapbox account.
- Brand logos: `src/shared/assets/brand-logos/`, rendered (not linked) in `src/pages/authorised-brands.tsx` and `src/pages/service-experience.tsx`.
- Site logos: `Summit Marine_Logo Master_03-NEG.png` (landing hero) and `_02-NEG.png` (S-triangle dividers in `src/pages/services.tsx`).
- Page title, description and Open Graph tags: `index.html`.

## Conventions

- TypeScript: `tsconfig.json` references `tsconfig.app.json` (`src/`) and `tsconfig.node.json` (`vite.config.ts`).
- Prettier: tabs (width 4), single quotes, trailing commas, print width 80, `endOfLine: "auto"` (keeps each file's existing line endings). Check `git diff --ignore-cr-at-eol` before committing.
- One `h1` (the hero logo). Section titles are `h2`, card titles `h3`.
- No em dashes in site copy.
