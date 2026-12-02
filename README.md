# TARIK ÉLECTRO

An independent, unofficial storefront prototype for a mobile phone retailer in Oulad Teima, Morocco. It demonstrates how customers could browse products, see specifications, find the shop and preview a WhatsApp inquiry. All eight products are examples, and store availability is unconfirmed. The interface displays “Prix sur demande” or its translation throughout the catalog.

## Run locally

Use Node.js 22.12 or later and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. The homepage opens in French by default. Use the globe control to switch between French, Arabic and English. The catalog has a desktop filter rail and a mobile filter dialog that updates the results as you select categories and brands.

```sh
npm run check
npm run build
npm run preview
```

Vite uses React Router when the optional `react-router` package is installed. A small History API adapter allows building and reviewing the same UI in environments with an incomplete offline package cache. The adapter is selected at build time. The type check reports when it uses the offline adapter and excludes the React Router integration file in that case.

## Content and routes

| File | Responsibility |
| --- | --- |
| `src/config.ts` | Verified store name, category, public address and telephone. Also holds the canonical origin, index policy and inquiry preview mode. |
| `src/products.ts` | Typed product examples, localized descriptions and search terms, verified specifications and manufacturer references. |
| `src/i18n.ts` | Typed French, Arabic and English interface dictionaries, including inquiry templates. |
| `src/routes.ts` | Localized URLs and static route inventory. Product slugs are stable across languages. |
| `src/metadata.ts` | Per-page metadata, canonical and language alternatives, and structured data definitions. |
| `scripts/prerender.mjs` | Generates the complete HTML documents, 404, response headers and the future sitemap. |
| `public/media/` | Local WebP imagery with responsive variations. The slug identifies the overview image, `-small` the listing thumbnail and `-detail` the gallery close-up. |

French routes include `/fr/catalogue/` and `/fr/produits/iphone-15-pro/`. Arabic and English use paths such as `/ar/products/iphone-15-pro/` and `/en/products/iphone-15-pro/`. An explicitly localized URL sets the interface language. The root route uses the saved browser preference when available and defaults to French. Catalog search, brand and category filters, and sorting can be shared through query parameters.

The prototype uses browser-local state for the language preference. WhatsApp previews are generated on the device from translated templates with the model name inserted. The preview offers no message-sending control and asks for no customer details. The public telephone and address-based Google Maps search are available on the contact page.

## Imagery and specifications

The studio artwork and recognizable model illustrations were created for this prototype with the built-in image generation tool. Product close-ups are crops of those same illustrations. They may differ from physical units and depict no store inventory. Replace them with owner-approved, licensed photography before using the catalog to market stock. The gallery identifies the illustrations in all three languages. Fonts are self-hosted under their open font licenses in `public/fonts/`. [Artwork notes and prompts](ARTWORK.md)

Each product links to its manufacturer for the technical specifications. Any plug or device variant shown is illustrative. The photos and catalog do not make commercial claims on behalf of the store.

## Search engine architecture

`npm run build` renders 34 separate HTML documents plus a 404. The homepage, catalog, contact and all 24 localized product pages include their content and unique metadata before JavaScript runs. Crawlable anchors connect the static pages. Filter parameters are intentionally excluded from canonical URLs and the sitemap.

Set `VITE_SITE_ORIGIN` in `.env.local` to the exact HTTPS origin, with no path, then rebuild to emit absolute canonical and reciprocal `hreflang` links. Each locale points to itself and the two translations. `x-default` points to the French equivalent. `/` canonicalizes to `/fr/`, and its saved-language redirect is browser-local. Without an origin, absolute metadata is omitted so the prototype cannot advertise an invented domain. [Google’s localized page guidance](https://developers.google.com/search/docs/specialty/international/localized-versions)

The demo emits a `noindex` meta tag and a Cloudflare `X-Robots-Tag`. `robots.txt` permits crawling so those directives can be read. The build suppresses the sitemap while `noindex` is active. The generator uses the same route inventory and localized metadata to emit canonical URLs with language alternates once an approved, indexable build has a real origin. [Google’s noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

A configured origin enables `WebSite` and `BreadcrumbList` markup. The contact page has an `ElectronicsStore` definition for an approved indexable build. Product and Offer markup are absent. After owner approval, replace the example catalog, validate model identifiers and commercial facts, and review indexing and WhatsApp activation independently before an official release.

## Cloudflare Workers static assets

`wrangler.jsonc` points to `dist/`, serves directory `index.html` files at their trailing-slash URLs and returns a static 404 for unknown paths. It uses static asset hosting without a Worker script. [Cloudflare static site routing](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/)

1. Build the site locally. If the approved demo host is already known, configure its HTTPS origin before building.
2. To preview through Wrangler on a development machine, run `npx wrangler dev` from the project root. This uses the same static asset configuration.
3. For a separately authorized deployment, sign in to the intended Cloudflare account with `npx wrangler login` and run `npx wrangler deploy`. Change the Worker name in `wrangler.jsonc` if the account already uses that name.
4. Verify a direct product URL in each language, an unknown route, and the `X-Robots-Tag` response header on the selected host. The generated `dist/_headers` is consumed by Cloudflare Workers Static Assets. [Cloudflare static asset headers](https://developers.cloudflare.com/workers/static-assets/headers/)

## Review checklist

- Open the homepage, catalog, product detail and contact at desktop and narrow phone widths.
- Test search with accented and Arabic terms, combine filters, change sort order and reset the empty state.
- Switch language on a product page and check language persistence, RTL alignment and translated WhatsApp previews.
- Use Tab and Escape to check focus in the navigation, search and preview dialogs.
- Inspect the emitted HTML for `noindex` and route-specific metadata. Check with and without `VITE_SITE_ORIGIN`.
