# Anna Medical College Website

## Getting started

1. `npm install`
2. `npm run dev`, then open http://localhost:5173

## Build

`npm run build` writes the site to `dist/`. Every page keeps its amcrc.org address
(`index.html`, `advantages.html`, `fees.html`, …), and `sitemap.xml` and `robots.txt` are generated.

## Where things live

- `src/main.tsx`: the site and its page routing
- `src/routes.ts`: each page's URL, title and meta description
- `src/shared/amc/`: shared components (nav, footer, hero, cards, galleries, forms) and site data
- `src/*.frame/index.tsx`: one folder per page
- `src/eTvan9B6C44HmzG3fGMx2c.prototype/index.css`: theme (colours, Host Grotesk font)
