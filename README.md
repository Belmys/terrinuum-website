# Terrinuum website

Professional bilingual static website for Terrinuum, designed for GitHub Pages.

## Characteristics

- French and English interface
- light and dark themes
- responsive layout
- accessible navigation and reduced-motion support
- interactive scientific response field drawn locally in the browser
- no tracking, database, paid dependency or external JavaScript library
- automated validation and GitHub Pages deployment

## Configure before publication

1. Open `script.js`.
2. Add the professional contact address to `SITE_CONFIG.contactEmail`.
3. Review the scientific wording and replace any text that needs to reflect Terrinuum's exact services.
4. If a custom domain is available, add it to the repository Pages settings. Do not add a `CNAME` file before domain ownership is confirmed.

## Local verification

```bash
npm test
npm run serve
```

Then open `http://localhost:4173`.

## GitHub Pages publication

The workflow in `.github/workflows/pages.yml` validates and deploys every push to `main`.

In the repository settings, open **Pages**, then choose **GitHub Actions** as the source. The deployment workflow will publish the site at the Pages URL shown by GitHub.

## Originality

The site takes inspiration from editorial scientific portfolios through typography, structured sections and an interactive field. Its code, text, color system, graphics and plant-science narrative are original to Terrinuum.
