# Him Craft Studio

React + Vite + Tailwind + Decap CMS. Everything on the site is driven by two data files that Decap edits:

- `public/data/products.json`  → pieces, categories, collections, photos, colours
- `public/data/site.json`      → announcement bar, hero text/photos, story, contact details, FAQs

Both files are bundled into the build, so the site never shows an empty page, and are re-read live in the browser.

## Run
    npm install
    npm run dev

## Check what loaded (phone-friendly)
Open the site with `?debug` at the end of the address (e.g. `https://your-site/?debug`).
It lists every product and marks any photo whose file is missing.

## Deploy (Cloudflare Pages)
Build command `npm run build`, output directory `dist`.
Every save in `/admin` commits to GitHub and triggers a rebuild (about 1–2 minutes).
