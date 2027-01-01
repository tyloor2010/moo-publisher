# Moo Publisher

Books and research by Mohamed Nasser, published as downloadable PDFs and a small set of browser-based readers.

[Open the catalogue](https://tyloor2010.github.io/moo-publisher/)

[![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/) [![TanStack Start](https://img.shields.io/badge/TanStack_Start-1.168-111827?style=flat-square&logo=reactquery&logoColor=FF4154)](https://tanstack.com/start) [![Vite](https://img.shields.io/badge/Vite-8.1-20232A?style=flat-square&logo=vite&logoColor=646CFF)](https://vite.dev/) [![Bun](https://img.shields.io/badge/Bun-1.5-20232A?style=flat-square&logo=bun&logoColor=FBF0DF)](https://bun.sh/)

## What’s here

The home page is a catalogue of nine books and research reports. Each title has a detail page with its description, PDF download and, where available, a link into the online reader. The preview opens the original PDF in a page-turning viewer.

Two books have section-by-section reading routes, chapter navigation and a print edition: *Cyber Security* and *Vibe Coder*. Their text is stored as typed blocks in `src/content/`; the same section renderer serves screen and print layouts.

| Route | Purpose |
| --- | --- |
| `/` | Catalogue |
| `/books/:id` | Title details, preview and download |
| `/:book/` | Online book cover and contents |
| `/:book/:slug` | A book section |
| `/:book/print` | Print-ready edition |

The build prerenders each route to HTML. GitHub Pages serves the result from `/moo-publisher/`; the workflow also publishes `404.html` so unknown paths load the app’s not-found page.

## Stack

| Layer | Tools | Role |
| --- | --- | --- |
| UI | React `^19.2.0`, Tailwind CSS `^4.3.5`, Radix Dialog `^1.1.15` | Components and styling |
| Routing and rendering | TanStack React Router `1.170.42`, TanStack Start `1.168.61` | File routes and static rendering |
| Book preview | PDF.js `^6.5.438`, page-flip `^2.0.7` | PDF pages and page turns |
| Build | Vite `8.1.7`, `@vitejs/plugin-react` `^5.2.0` | Development and production builds |
| Checks | TypeScript `^5.8.3`, Vitest `^4.1.12`, ESLint `^9.32.0` | Types, tests and linting |
| Package manager | Bun `1.5.0` | Installs from `bun.lock` |

## Project layout

```text
.github/workflows/deploy.yml   Automated Pages deployment
public/files/                  Book covers and PDFs
scripts/static-pages.ts        Static route list generator
src/
  components/book/             Reader and print views
  components/showcase/         Catalogue and preview components
  content/                     Catalogue and book text
  routes/                      File-based site routes
  test/                        Catalogue, content and route tests
  router.tsx                   Router base-path configuration
vite.config.ts                 Vite plugins and static rendering
bun.lock                       Resolved package versions
```

## Develop

Install the locked dependencies and start the local server:

```sh
bun install --frozen-lockfile
bun run dev
```

Run the repository checks and build:

```sh
bun run typecheck
bun run lint
bun run test
VITE_STATIC_SITE=true PAGES_BASE=/moo-publisher/ bun run build
bun run preview
```

Pushing to `main` runs the same checks, builds every route as a static file and deploys `dist/client` to GitHub Pages. No secrets are needed; the workflow sets `VITE_STATIC_SITE` and `PAGES_BASE` for the static build.

## Author

Mohamed Nasser (**[@tyloor2010](https://github.com/tyloor2010)**)
