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

The site is hosted on Hostinger. Every push to `main` runs `.github/workflows/deploy.yml`. GitHub builds
the site and uploads the compiled files (the contents of `dist/`) to Hostinger over FTP. Nothing is built
on the hosting itself.

The FTP details are stored as repository secrets on GitHub (Settings > Secrets and variables > Actions):
`FTP_SERVER`, `FTP_USERNAME` and `FTP_PASSWORD`. Use an FTP account whose directory is this website's own
`public_html` folder (hPanel > Files > FTP Accounts), so the upload cannot touch any other website on the
hosting plan.

Only files that changed since the last upload are sent. The upload keeps a small file named
`.ftp-deploy-sync-state.json` on the server to remember what it sent. Do not delete it.

To run a deploy by hand, open the Actions tab, choose "Build and deploy" and click "Run workflow".
Tick "Test run" there to see what would be uploaded without changing anything on the server.

## Before going live

- The enquiry form uses `mailto:`. Point its `action` at a form service (Formspree, Web3Forms, etc.) in `src/components/EnquiryForm.astro`.
- `public/images/logo.jpg` is the old low-res JPG logo; swap in an SVG/PNG when available.
