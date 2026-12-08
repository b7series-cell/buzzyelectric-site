# Buzzy Electric website (design previews)

Astro rebuild of buzzyelectric.com with four design renditions to compare, switched from the thin bar at the top of every page:

| Rendition                 | Home  | Service pages                                              |
| :------------------------ | :---- | :--------------------------------------------------------- |
| 4 Buzzy (default)         | `/`   | `/services/generac-generators`, `/services/panel-upgrades` |
| 1 Less is more            | `/v1` | `/v1/services/...`                                         |
| 2 Classic                 | `/v2` | `/v2/services/...`                                         |
| 3 Cinematic               | `/v3` | `/v3/services/...`                                         |

Every page carries `<meta name="robots" content="noindex, nofollow, noarchive">` so the previews stay out of search results. Remove it, and the rendition bar (`src/components/RenditionBar.astro`), before launch.

| Command           | What it does                         |
| :---------------- | :----------------------------------- |
| `npm install`     | Install dependencies                 |
| `npm run dev`     | Dev server at http://localhost:4321  |
| `npm run build`   | Build the static site into `./dist/` |
| `npm run preview` | Serve the built site locally         |

Pushing to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`), which builds with `PAGES_BASE` set to the repo name so links work under the project sub-path.

Copy lives in `src/data/`, Buzzy's art and videos in `public/buzzy/`, and the original character sheet in `brand/`. The quote form opens an email to sales@buzzyelectric.com; point it at a form service before launch.
