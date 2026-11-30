# Alagappa.org

React (Vite) website for the Alagappa Group of Educational Institutions.
Design based on the Univet "Blue" university theme; content from the previous
alagappa.org site and the Alagappa media Google Drive.

## Run

    npm install
    npm run dev       # http://localhost:5180
    npm run build     # output in dist/

## Where things live

- `src/styles/global.css` – design tokens (navy #003A65, gold #FDC72F, Bitter/Inter) and shared classes
- `src/components/` – Preloader, Header, Footer, BackToTop, shared UI (Button, SectionTitle, PageBanner, Tabs, Reveal, Counter, Img)
- `src/components/Logo.jsx` – vector logo (traced mark `public/brand/mark.svg` + tagline `tagline.svg` + Arial wordmark). `public/brand/logo-full.svg` is a standalone copy; `logo.png` (1600px) is generated from it for social sharing.
- Photos: only images large enough to display sharply are kept (small screenshots and photos of screens were removed). Hero/banner images use `NN-xl.webp` (2000–2400px).
- `src/data/site.js` – contact details, social links, navigation, institution list
- `src/data/media.js` – manifest of Drive photos (generated; files in `public/media/<album>/NN.webp` + `NN-sm.webp`)
- `src/data/founderData.js`, `institutions.js`, `toppers.js`, `gallery.js` – page content
- `src/pages/` – one file + one CSS file per page

Icons are imported per-file (`@phosphor-icons/react/dist/csr/<Name>`) to keep bundles small.

## Publishing (GitHub Pages)

Run `npm run deploy`. It builds the site with `BASE_PATH=/Alagappa_org/` and force-pushes
`dist/` to the `gh-pages` branch, which GitHub Pages serves at
https://thenmozhi-alagappa.github.io/Alagappa_org/ . The build prefixes all `/public` asset
paths with the base and copies `index.html` to `404.html` so deep links work.
For a custom domain (e.g. alagappa.org), build with `BASE_PATH=/` and add the domain in the repo's Pages settings.
