# CrosbyConfigurations

Portfolio and client site for CrosbyConfigurations: quote builders, savings calculators, product configurators, booking flows and dashboards for small businesses. The home page opens on a 3D laptop showing the old site, dives into a collection of ten tools shown for thirty sample businesses (each with its own brand, layout and 3D scene), then lays out the live work, pricing, process and a way to get in touch.

**Live:** https://crosbyconfig.netlify.app

## How it's built

- **No build step.** Plain HTML, CSS and ES modules. Three.js is vendored in `/vendor` and mapped with an import map.
- **The collection loads on demand.** `assets/collection.js` keeps a small registry of the thirty demo worlds (business name plus a dynamic import). A world's code downloads only when it is shown; the first one waits until the visitor is about a screen away from the collection.
- **Styles.** `assets/base.css` is shared by every page (fonts, colors, label tape, buttons, top bar, footer, secondary pages). `assets/home.css` holds the hero and the collection, and `assets/sections.css` the sections below it, loaded without blocking the first paint. New site rules are scoped under `.hs` so the demo worlds never pick them up.
- **Forms.** Three Netlify forms, all in the static HTML: `contact` (the project form), `chat` (the chat helper) and `spec` (the five-step spec pop-up that appears once after a minute). Each has a honeypot. If a submission fails, the visitor gets their message back to copy plus an email link. Add `?nopop` to skip the pop-up or `?popnow` to open it at once.
- **Accessibility.** Real HTML text, keyboard-operable tabs, toggles and dialogs, visible focus, AA contrast and `prefers-reduced-motion` support (the hero becomes a still view).

## Things you might change

| What | Where |
|---|---|
| Tool prices | `TOOLS` in `assets/collection.js` |
| Site package prices (new site, per page, care plan) | `SITE` in `assets/collection.js` |
| Founding-client spots and discount | `FOUNDING` in `assets/collection.js` |
| The same prices as static text (for search engines and no-JS visitors) | `index.html`: search for `2,450`, `1,750` and `245` |
| Booking link for "Book a call" buttons (hidden while empty) | `BOOK_URL` at the top of `assets/home.js` |
| The site's address (canonical, share tags, LD-JSON, sitemap, robots) | `node scripts/set-domain.mjs https://www.example.com` |
| The share image | `node scripts/og.mjs` redraws `og.png` |

## Files

| File | Purpose |
|---|---|
| `index.html` | The home page |
| `hire/index.html`, `privacy/index.html`, `404.html` | Page for employers, privacy policy, not-found page |
| `assets/home.js` | Home page behavior: top bar, hero, estimator, contact form, chat, spec pop-up |
| `assets/collection.js` | The tools, the world registry and the stage |
| `assets/laptop.js` | The 3D laptop hero |
| `assets/flag-*.js`, `assets/worlds-*.js`, `assets/*-kit.js`, `assets/reskin-rig.js` | The demo worlds and their shared helpers |
| `netlify.toml` | Publish settings, headers, the `/counter/` redirect |
| `sitemap.xml`, `robots.txt` | Search engines |
| `tests/smoke.spec.mjs` | Browser smoke tests (Playwright) |

## Run it locally

```sh
npx serve .
```

## Tests

Smoke tests run in Chromium on desktop and an iPhone-sized viewport: no script errors, one headline, every nav link and anchor resolves, all three Netlify forms and their fields are in the static HTML, no demo code loads before it's needed, all thirty worlds mount, the estimator prices correctly, no retired prices remain, the share tags and LD-JSON are right, the chat and spec pop-up work, and the secondary pages load.

```sh
npm install
npx playwright install chromium
npm test
```

They also run on every push and pull request through GitHub Actions (`.github/workflows/test.yml`).

## Deploy

The site is hosted on Netlify. Upload the folder on the project's Deploys page, or run:

```sh
netlify deploy --prod --dir .
```
