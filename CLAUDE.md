# summit-marine

Website for Summit Marine Refrigeration. A Vite 7 + React 18 single-page app with Tailwind 4, GSAP and Mapbox GL. Deployed to GitHub Pages with `gh-pages`.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | `tsc -b && vite build` |
| `npm run deploy` | Builds (via `predeploy`) and publishes `dist/` with `gh-pages -d dist` |
| `npm run lint` | ESLint |
| `npm run preview` | Preview the build |
| `npm run generate` | Plop generators: `feature`, `route`, `route-component`, `ui` |
| `npx vitest` | Tests (jsdom, setup in `src/test/setup.ts`) |

`vite.config.ts` sets `base: './'` so the build works under the GitHub Pages sub-path.

## Environment

- `.env` holds `VITE_MAPBOX_ACCESS_TOKEN`, used by `src/features/map/map.tsx`. `VITE_` variables are inlined into the client bundle at build time.
- `.env` is not listed in `.gitignore`. Never commit it.

## Structure

- `src/app/`: root, provider, hooks.
- `src/routes/`: `home-route.tsx`, `not-found.tsx`.
- `src/pages/`: the single-page sections (landing, about, services overview, service cards, service experience, authorised brands, chat, hero filler).
- `src/features/`: `map` (Mapbox location map), `infinite-scroll`.
- `src/widgets/`: layout, modal.
- `src/shared/`: assets (images, brand logos, video, icons), `lib/config` (contact details, paths), `lib/constants` (styles), `lib/gsap-config.ts`, types, ui.

## Content and config

- Phone, email and address: `src/shared/lib/config/contact.ts`. Used by `shared/ui/contact-links`.
- Map location: hardcoded `coords` in `src/features/map/map.tsx`. Update it whenever the address changes.
- Authorised brand logos: `src/shared/assets/brand-logos/`, rendered in `src/pages/authorised-brands.tsx`.
- Site logo images: `src/shared/assets/` (used in `landing.tsx`, `service-experience.tsx`, `authorised-brands.tsx`).

## Conventions

- Prettier: tabs (width 4), single quotes, trailing commas, print width 80, `endOfLine: "cr"`. Because of the CR setting, formatting can make whole files show as changed in git even when only line endings differ. Check `git diff --ignore-cr-at-eol` before committing.
- Use the Plop generators for new features, routes and UI components.
- No em dashes in site copy.
