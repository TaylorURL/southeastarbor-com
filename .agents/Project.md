# Southeast Arbor Care

Website for a family-owned tree service in Pasadena, Texas. Each page is a finished HTML document before any JavaScript runs, then React hydrates it.

## Content

- Business facts, services, towns, reviews and legal text come from `src/constants/*`. Page headings and copy sit in the view or component that shows them.
- Add a town, a service or a guide to its list in `src/constants/*`, to `GROUPS` in `src/components/layout/Header.jsx`, and to `public/llms.txt`. The page is built from the list alone, but the menu and `llms.txt` are typed by hand.
- The longer text of a service, town or guide page is in the matching `*GuideConstants.js` or `GuideContentConstants.js`, keyed by slug, so the menu's bundle stays small. A new entry in a list needs one there too. City rules carry a link to the city's page in `sources`.
- Set `stormMode` in `src/constants/companies/CompanyConstants.js` to show the storm banner, with the phone number, on every page.
- The site has no form. Estimates are asked for by phone, and `src/components/sections/CallCard.jsx` shows the number and hours.
- Put photos through `scripts/photos.sh` (640, 1080 and 1600 px WebP, each under a byte cap). Commit only the WebP files.

## Build

- `npm run build` runs a client build, an SSR build of `src/EntryServer.jsx`, then `scripts/PrerenderService.js`, which writes one HTML file per route with its title, meta, JSON-LD and a hero image preload.
- The route wrapper in `src/services/routes/RouteService.js` uses `React.lazy` only until a page's chunk has loaded. After that it renders straight through, which stops hydration flashing a fallback over markup already on screen.
- A failed chunk load retries twice, 300 ms apart, then reloads the tab once (`src/services/routes/RouteRecoveryService.js`). After that it only reports, and the prerendered page stays readable.
- Keep the build target `es2019`. A browser one version short of optional chaining rejects the whole module and the page never hydrates.

## Commands

- `npm install`, `npm run dev` (http://localhost:5199), `npm run build`.
- Before landing: `npm run lint` and `npm run format:check`; `npm run format` fixes the second.
- Needs Node 22 or newer. `VITE_SITE_URL` overrides the canonical origin.
