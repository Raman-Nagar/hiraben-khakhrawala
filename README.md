# Hiraben Khakhrawala — Client Website Preview

A responsive, editorial food-commerce preview built for **Hiraben Khakhrawala** (Vidyavihar East, Ghatkopar East, Mumbai) using **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Motion**, **Lucide React**, and **Next.js Image**.

## Key Features

- **Brand & Heritage Design System**: Warm cream (`#F8F3E9`), deep maroon (`#6B2526`), saffron gold (`#D89A32`), olive green (`#343D2B`), and charcoal (`#282522`) with `Cormorant Garamond` display headings and `Manrope` body typography.
- **Editable Central Data Files**:
  - `src/config/business.ts` — Business details, Vidyavihar East / Ghatkopar East address, Google Maps coordinates (`19.0751694, 72.8968073`), primary listed phone (`+91 9920562213`), separately configurable Magicpin enquiry number (`+91 8796576868`), Google-linked rating (`4.8/5` from `92 reviews`, captured `2 December 2026`), and reusable WhatsApp/enquiry message generator.
  - `src/config/products.ts` — Provisional public listing categories (`Khakhra`, `Bhakhri`, `Farsan`) and 10 researched product variants.
- **Full Multi-Page Experience**:
  - `/` — Editorial homepage (navigation, hero, brand intro, category showcase, featured khakhra, bhakhri & Diwali farsan spotlight, Google rating trust section, store map/directions, validated enquiry form, footer).
  - `/products` — Searchable & filterable catalogue synced with URL query parameters (`?category=...&q=...`).
  - `/products/[slug]` — Individual product detail pages with quantity selector, live WhatsApp/enquiry message generator, copy-to-clipboard, and direct call CTA.
  - `/contact` — Store visit details, embedded Google Map, distinct contact lines, and validated enquiry form.
- **Mobile-First & Accessible**:
  - Native `<dialog>` enquiry modal with keyboard/focus handling and scroll containment.
  - Responsive mobile navigation drawer and sticky bottom mobile CTA bar (`Call Store` + `Quick Enquire`).
  - Semantic landmarks, `<search>`, `sitemap.xml`, `robots.txt`, Open Graph metadata, and factual `GroceryStore` + `BreadcrumbList` JSON-LD structured data.

## Factual & Visual Transparency

- Product names represent provisional public listing data, not a verified live inventory catalogue. No unverified prices, weights, ingredients, nutritional facts, shelf life, stock status, or delivery promises are displayed.
- Editorial concept photography in `public/images/` is used for visual presentation until authentic store and packaging photos are supplied.
- The listed phone (`+91 9920562213`) and the Magicpin enquiry number (`+91 8796576868`) are kept distinctly configurable and labeled.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website preview.

## Production Build & Vercel Deployment

```bash
npm run lint
npm run build
npm run start
```

This repository is ready to deploy directly to Vercel with zero extra configuration.
