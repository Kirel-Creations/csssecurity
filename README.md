# Crystal Staffing Solutions (CSS) — Astro site

The csssecurity.in content, rebuilt in Astro. CSS logo red (#B1241A), deep navy (#030519) and white;
Oswald / Poppins type.

## Run it

```bash
nvm use      # Node 22.23.4+ required (see .nvmrc)
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Where things live

- `src/data/site.ts` — all text: company details, services, FAQs, offices, careers, gallery
- `src/styles/global.css` — design tokens (colours, fonts, spacing). Change `--red` to switch the highlight colour
- `src/components/` — header, footer, service stack, stats, process cards, FAQ, CTA, enquiry form
- `src/pages/` — Home, Who We Are, Services (+ one page per service), Gallery, Careers, Contact
- `public/images/` — photos; `css-*` are the CSS uniform set (Dec 2026), the rest came from csssecurity.in

## Deploying

The site is hosted on GitHub Pages. Every push to `main` runs `.github/workflows/deploy.yml`, which builds
the site and publishes the compiled files (the contents of `dist/`).

One-time setup on GitHub: Settings > Pages > Build and deployment > Source: "GitHub Actions".

Until a custom domain is connected, the site is served from a sub-folder
(`https://kirel-creations.github.io/csssecurity/`). The pages are written with top-level links such as
`/contact`, so for that address the build adds the sub-folder to every link. This is done in
`astro.config.mjs` and is switched on by the `SITE_BASE` setting, which the workflow fills in by itself.
A normal `npm run build` on your computer is not affected.

To connect the real domain: add it under Settings > Pages > Custom domain, point the DNS records to
GitHub Pages, then open the Actions tab, choose "Build and deploy" and click "Run workflow" once so the
links are rebuilt for the new address.

## Before going live

- The enquiry form uses `mailto:`. Point its `action` at a form service (Formspree, Web3Forms, etc.) in `src/components/EnquiryForm.astro`.
- `public/images/logo.jpg` is the old low-res JPG logo; swap in an SVG/PNG when available.
