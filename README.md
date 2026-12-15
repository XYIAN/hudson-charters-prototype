# Hudson Charters prototype

A single-page landing-page prototype for **Hudson Charters**, a fictional yacht
charter business. Built by [Kyle Dilbeck](https://www.kyledilbeck.com) in 2023
with React, React Router, styled-components and Sass.

The app has three screens:

| Path       | Screen                                                       |
| ---------- | ------------------------------------------------------------ |
| `/`        | Home: title, intro copy, two example cards, "Let's Get Started!" link |
| `/Inquire` | Book now / inquiry page (empty layout placeholder)           |
| `/404`     | Placeholder 404 page; every unknown path redirects here      |

## History

This repository started in April 2023 as the code for Kyle's Yamaha interview
prototype (see
[XYIAN/yamaha-react-design-interview-2023](https://github.com/XYIAN/yamaha-react-design-interview-2023)
for that project on its own). On 2023-04-29 the `revamp` commit pivoted it into
the Hudson Charters landing page. The full 2023 commit history is kept as-is;
the first commit of 2026 adds the last 2023 edits that had been left
uncommitted in the working copy.

## What changed in 2026, and what didn't

The app itself was intentionally left as it was in 2023. The 2026 work only
keeps it buildable, secure and checked:

- **Create React App -> Vite.** `react-scripts` 5.0.1 is unmaintained and was
  the source of nearly all `npm audit` findings. App code changes were limited
  to:
  - moving `index.html` to the project root (without `%PUBLIC_URL%`)
  - renaming `src/index.js` to `src/index.jsx` and dropping the CRA
    `reportWebVitals` boilerplate
  - importing the router from `react-router` instead of `react-router-dom`
  - moving the `@import './background.scss'` line to the top of
    `src/themes/root/index.css`, so Vite keeps the background styles that
    CRA used to hoist
  - the `@testing-library/jest-dom` import path in `src/setupTests.js`
  - lint fixes: removing an unused `React` import in `BookNowIndex.jsx`,
    and two commented `eslint-disable-next-line` lines for the intentional
    slide-in effect in `HomeIndex.jsx` and `ErrorPage.jsx`
- **Image metadata.** Embedded camera and location EXIF data was stripped
  from `src/assets/images/setup.png` across the whole history before the repo
  was published; the pixels are unchanged.
- **Framework upgrades:** React 18 -> 19, `react-router-dom` 6 -> `react-router`
  8 (v8 dropped the `-dom` package; same `BrowserRouter`/`Routes` API),
  styled-components 5 -> 6. Other packages got non-breaking updates only.
- **Unused packages removed:** `compass` and `scss` (unrelated npm packages,
  not the Sass compiler), Babel plugins and `react-is` that only silenced CRA
  peer warnings, `typescript` (no TS files) and the CRA Jest/Testing Library
  setup.
- **yarn -> npm** (`package-lock.json`), matching Kyle's other repos.
- **Node:** `.nvmrc` pins Node 26; `engines` allows Node 22.22.2+, 24.15+ or
  26+ (the ranges supported by React Router 8 and jsdom).
- **Quality checks:** ESLint 10 flat config, one Vitest smoke test for the
  routes, GitHub Actions CI, Dependabot, Netlify config.

Left as-is on purpose: the UI, copy, styles, the 2023 code style (the repo is
not reformatted, so `npm run format:check` reports the original files), the
unused `public/users/*.json` fixtures and `src/logo.svg`, and `axios`, which is
installed but not currently imported.

## Tech stack

| Package           | Version |
| ----------------- | ------- |
| react / react-dom | 19.3.1  |
| react-router      | 8.5.4   |
| styled-components | 6.7.0   |
| sass              | 1.109.0 |
| axios             | 1.22.0  |
| vite              | 8.4.3   |
| eslint            | 10.17.0 |
| vitest            | 5.1.2   |

## Scripts

Requires Node 22.22.2+, 24.15+ or 26+ (Node 26 recommended: `nvm use`).

```sh
npm install
npm run dev           # start the Vite dev server
npm run build         # production build to dist/
npm run preview       # serve the production build locally
npm run lint          # ESLint
npm test              # Vitest (jsdom)
npm run format:check  # Prettier check (not enforced, see above)
```

## Deploy

`netlify.toml` configures Netlify: build command `npm run build`, publish
directory `dist`, Node 26, and an SPA fallback (`/* -> /index.html`, status 200)
so deep links such as `/Inquire` load the app. Connect the repository in
Netlify to deploy. CI (`.github/workflows/ci.yml`) runs `npm ci`, lint, tests
and build on pushes to `main` and on every pull request.
