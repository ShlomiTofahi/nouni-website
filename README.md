# NOUNI — A little more than basic.

A Next.js (App Router, TypeScript, Tailwind CSS) landing page for NOUNI baby
rompers, converted from Shlomi's uploaded single-file HTML design. This is a
design preview: there are no prices, checkout, or live commerce features yet.
The shopping bag simply reports that it is empty, and search filters the four
products in Collection 01 / The Everyday Edit.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Other commands

```bash
npm run lint
npm run build
npm start
```

## Structure

- `src/app/` — root layout, global styles, and the home page
- `src/components/` — Header (mobile menu, search toggle, empty-bag message),
  Hero, Collection, Story, Footer, and the client-side Storefront wrapper
  that holds the search state
- `src/data/products.ts` — the four Collection 01 products
- `public/images/` — the six photos extracted from the original design's
  embedded base64 images (hero, four products, story detail)
