# Ke Wang — Personal Portfolio

Bilingual portfolio for Ke Wang (王柯), an HKU BBA student double-majoring in Marketing and Finance, graduating in May 2028.

Live site: https://kkatherine0819-del.github.io/Wang-Ke---Portfolio/

## Run locally

Serve this directory with any static HTTP server, for example:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/. No package installation, build step or CDN is required.

## Structure

- `index.html`: page structure, default English text, metadata and download links
- `styles.css`: responsive layout, typography, project artwork and reduced-motion support
- `app.js`: Chinese translations, bilingual experience/project content and interactions
- `assets/images/hero-portrait.jpg`: original color portrait, retained from the previous site
- `assets/images/vivix-logo.svg`: original Vivix logo from the official website
- `assets/fonts/`: locally served fonts with their SIL Open Font License files
- `assets/resume/Ke_Wang_Resume_EN.pdf`: current English resume
- `assets/resume/Ke_Wang_Resume_ZH.pdf`: current Chinese resume
- `assets/resume/Wang_Ke_CV.pdf`: updated English resume at the previous site's legacy download URL

## Updating content

English page copy is in `data-t` elements in `index.html`. The matching Chinese copy is in the `zh` dictionary in `app.js`. Experience entries and project summaries have both English and Chinese versions in `app.js`.

Replace both PDFs when updating the resume. Keep the filenames stable so saved download links continue to work. Update the month beside the links in `index.html` when a new version is published. The public filenames deliberately omit employer-specific availability information.

Project summaries distinguish internship contributions, academic coursework and competition concepts. The site reports research and recommendations, without implying implementation or revenue results.

## Design and accessibility

- Original color portrait and official Vivix wordmark
- Warm paper, charcoal, vermilion and chartreuse palette
- Fluid desktop and mobile layouts
- Native keyboard-accessible experience disclosures and project dialogs
- Persistent English/Chinese language switch
- Reduced-motion support and progressive enhancement
- Direct email and phone links; no third-party form service or tracking

## Deployment

The existing GitHub Pages site publishes the root of the `main` branch. Push the updated static files and resume assets there to retain the original URL.

## Asset provenance

Representative benchmark logos are stored locally, unmodified, from official sources (retrieved December 11, 2026):

- Higgsfield: https://higgsfield.ai/icon.png
- Dreamina: https://sf16-web-login-neutral.capcutstatic.com/obj/capcut-web-login-static/growth/dreamina/landing_page/static/svg/dreamina-a6-logo.9bdfbbc8a1.svg
- Kling AI: https://s16-kling.klingai.com/kos/s101/nlav112918/kling-homepage-aio/logo-180x180.png
- PixVerse: https://cdn.pixverse.ai/media/pixverse/favicon.svg

Project details distinguish research recommendations and concept proposals from measured business outcomes. The eight-lens research framework is expandable; the default view emphasizes outputs and visual summaries.

Vivix wordmark source: https://vivix.ai/_next/static/media/home-v2-logo.1je54ji3b5rl8.svg (retrieved December 11, 2026). The original vector is stored locally without changes. The dark project panel uses CSS to display a white version.

Manrope and DM Sans are served locally under the SIL Open Font License. See the license text files in `assets/fonts/`.
