# CrosbyConfigurations

Portfolio and client site for CrosbyConfigurations: quote builders, savings calculators, product configurators, booking flows and dashboards for small businesses. Every demo on the page is live and switches between three industries, each with its own layout, palette and fonts.

**Live:** https://crosbyconfig.netlify.app

## How it's built

- **One file.** `index.html` holds all markup, styles and scripts. No framework and no build step, so a deploy is a single upload.
- **3D.** Three.js (from a CDN) powers the moving-truck, cabinet and tile demos. Everything else is plain DOM and SVG.
- **Chat and spec pop-up.** A guided chat (quick answers plus messages straight to Bailey, Netlify form `chat`) and a five-step spec sheet that appears once after 60 seconds (Netlify form `spec`). Add `?nopop` to skip the pop-up or `?popnow` to open it at once. Set `BOOK_URL` in the script to show booking buttons.
- **Forms.** The contact form uses Netlify Forms (`name="contact"`) with a honeypot field. If a submission fails, the visitor gets their message back to copy, plus a prefilled email link, so no enquiry is lost.
- **Accessibility.** Real HTML text, keyboard-operable tabs and toggles, visible focus rings, and `prefers-reduced-motion` support.
- **Headers.** `netlify.toml` sets security headers (nosniff, frame options, referrer and permissions policies) and cache rules.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole site |
| `404.html` | Not-found page |
| `hire/index.html` | Page for employers |
| `privacy/index.html` | Privacy policy |
| `pages.css` | Shared styles for the secondary pages |
| `netlify.toml` | Publish settings and headers |
| `sitemap.xml`, `robots.txt` | Search engines |
| `og.png` | Share image |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Browser and home-screen icons |
| `tests/smoke.spec.mjs` | Browser smoke tests (Playwright) |

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
```

## Tests

Smoke tests run in Chromium on desktop and an iPhone-sized viewport. They check that the page loads without script errors, the headline reads correctly, the icons and canonical address are right, every nav link points at a real section, the contact form is wired for Netlify, the quote builder produces a price, and nothing overflows sideways on a phone.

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
