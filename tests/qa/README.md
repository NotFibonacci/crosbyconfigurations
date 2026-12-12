# QA tools (not deployed: netlify.toml 404s everything under /tests/)

These are the checks used to build and launch the site. Run from the repo root.

- `ROOT=$PWD PORT=8150 PAGE=/ node tests/qa/run.mjs --kinds=phone,desktop --fs`
  Opens every one of the 30 demos (bezel and full screen, phone 390×844 and desktop 1440×900) and checks for script errors, inner scrolling panels, sideways overflow, overlapping or cut-off text, the main visual being uncovered (and first on phone), 40px tap targets, the business logo, the mockup note and the full-screen exit. Prints a pass/fail table. `--only=id1,id2` limits worlds; `--shots --out=dir` saves screenshots; `--vis=file.json` overrides the main-visual selectors in `vis.json`.
- `ROOT=$PWD PORT=8150 PAGE=/ node tests/qa/shot.mjs <phone|desktop> <worldId> <out.jpg> [js] [waitMs] [fs]`
  One screenshot of one demo (serves on PORT+1). `FULL=1` for a full-page shot.
- `ROOT=$PWD PORT=8150 node tests/qa/touch-scroll.mjs [--only=a,b] [--api]`
  Real touch swipes on a phone: checks that a vertical swipe scrolls the page from every demo's visual and controls, in the bezel and full screen, that sideways drags still work, and that the homepage scrolls from any element.
- `npm test` runs the Playwright smoke suite in `tests/smoke.spec.mjs` (64 tests).

Environment variables: `PW` = path to a Playwright `index.mjs` (defaults to a sandbox path), `FONTS` = a folder of `@fontsource` packages so demos render with their real fonts when Google Fonts is blocked.

3D needs Chromium with `--use-gl=swiftshader --enable-unsafe-swiftshader` (already set in the tools). It is slow on 2 cores: use `--only` while iterating.

`AGENT-BRIEF.md` is the shared brief given to every build agent (rules, taste, verification). `vis.json` maps each world id to its main visual's CSS selector; update it when a world's markup changes.
