# CrosbyConfigurations

Static portfolio site for CrosbyConfigurations, hosted on Netlify.

- `index.html` is the whole site (styles and scripts inline). three.js and Google Fonts load from public CDNs.
- The contact form uses Netlify Forms (form name `contact`). Submissions appear under Forms in the Netlify project.
- `netlify.toml` sets security and cache headers. No build step.

Deploy: push to the connected repo, or run `netlify deploy --prod --dir .` from this folder.
