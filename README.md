# High Caliber Roofs — Marketing Site

Commercial roofing marketing site for **High Caliber Roofs** (SC, NC, GA & TN). Built with the Next.js App Router.

## Tech stack

| Layer | Choice |
|--------|--------|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| UI | React 19, [Tailwind CSS v4](https://tailwindcss.com/) |
| Language | TypeScript |
| Motion | [Framer Motion](https://www.framer.com/motion/) |
| Icons | [Font Awesome](https://fontawesome.com/) (React) |

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # run production server
npm run lint    # ESLint
```

## Project layout

```
app/                    # Routes, layouts, API routes
  page.tsx              # Homepage
  layout.tsx            # Root layout: metadata, JSON-LD, tracking scripts, Header/Footer
  about/                # About page (+ layout with LocalBusiness schema)
  blog/                 # Blog index (placeholder — see docs/CONTENT_PAGES.md)
  faq/                  # FAQ page (placeholder — see docs/CONTENT_PAGES.md)
  contact/              # Contact page + ContactForm
  work/                 # Projects / portfolio
  privacy-policy/
  terms-of-service/
  services/             # One folder per service (page + layout with Service + BreadcrumbList schema)
  api/
    contact/route.ts    # Form POST → Zapier webhook
    recaptcha-config/   # Exposes public reCAPTCHA site key to the client

components/             # Shared UI (Hero, Header, Footer, service sections, modals, etc.)
lib/
  load-data.ts          # Builds site data from JSON + defaults (navigation, copy, image paths)
  load-seo.ts           # Reads per-page SEO from markdown
  google-ads-tracking.ts
  recaptcha.ts

data/seo/               # Per-route SEO: title, description, keywords, OG fields (*.md)
docs/
  CONTENT_PAGES.md      # How to extend Blog + FAQ for content developers
types/site-data.ts      # TypeScript shapes for navigation, footer, etc.

public/
  images/               # Static images (referenced in load-data, components, config)
  llms.txt              # AI / LLM crawler summary (GEO)
  manifest.json

High_Caliber_Roofs_config.json   # Company, contact, branding, SEO defaults, social links
```

## Configuration (two sources of truth)

1. **`High_Caliber_Roofs_config.json`** (repo root)  
   Company name, phone, email, address, geo, branding paths, default SEO (`siteUrl`, `siteTitle`, `metaDescription`, OG image), social URLs, ratings.  
   Read in **`app/layout.tsx`** (metadata + organization/website JSON-LD) and merged with defaults in **`lib/load-data.ts`**.

2. **`lib/load-data.ts`**  
   Exports `loadSiteData()`: navigation, hero copy, section copy, image paths for homepage sections, about page, service carousel cards, etc.  
   **Always check here** when a page shows wrong text or a broken image path — many values are hardcoded in this file, not only in the JSON.

## SEO

- **Per-page meta**: `data/seo/<page>.md` and `data/seo/services/<slug>.md` — parsed by `lib/load-seo.ts` via `generatePageMetadata()` in route `layout.tsx` files.
- **Sitemap**: `app/sitemap.ts` → `/sitemap.xml`
- **Robots**: `app/robots.ts` — includes AI crawler rules and sitemap URL
- **Structured data**: Root layout (LocalBusiness / RoofingContractor + WebSite); about layout; each service `layout.tsx` (Service, BreadcrumbList, offers)
- **`public/llms.txt`**: Short brand + services summary for tools that read it (GEO)

## Forms & API

- **`app/contact/ContactForm.tsx`** — used on `/contact` and inside **`components/QuoteModal.tsx`** (global quote CTA).
- Submissions: **`POST /api/contact`** validates input, optional reCAPTCHA v3, then **`fetch(ZAPIER_WEBHOOK_URL)`** with JSON: name, email, phone, address, message, and **`googleAds`** (from `lib/google-ads-tracking.ts` via the client). Service-page forms also POST **`serviceType`**; include it in the Zapier payload in **`route.ts`** if Zaps need it.
- **`components/ServicePageHero.tsx`** embeds its own form with the same API contract.

## Environment variables

Create **`.env.local`** (not committed; see `.gitignore`). Typical keys:

| Variable | Purpose |
|----------|---------|
| `ZAPIER_WEBHOOK_URL` | Required for contact API — Catch Hook URL from Zapier |
| `RECAPTCHA_SITE_KEY` | Client-side (via `/api/recaptcha-config`) |
| `RECAPTCHA_SECRET_KEY` | Server-side verification in `/api/contact` |

Tracking (GTM, Clarity, ClickCease, GHL) is wired in **`app/layout.tsx`**; IDs live in code unless you later move them to env.

## Third-party & tracking (root layout)

Scripts in **`app/layout.tsx`** include Google Tag Manager, Microsoft Clarity, ClickCease, and Go High Level number-pool scripts. **`components/GoogleAdsTracking.tsx`** captures ad click parameters from the URL into `localStorage` for attribution.

## Styling

- Global styles: **`app/globals.css`**
- Tailwind v4 via **`postcss.config.mjs`**
- Brand green accent is widely used as `#46EA00`; dark neutrals `#1A1A1A` / `#2A2A2A`

## Deployment

Configured for **[Vercel](https://vercel.com)** (or any Node host that runs `next build` / `next start`). Set production env vars in the host dashboard — especially `ZAPIER_WEBHOOK_URL` and reCAPTCHA keys.

## Useful files for new tasks

| Task | Start here |
|------|------------|
| Change header / footer / nav | `components/Header.tsx`, `Footer.tsx`, `lib/load-data.ts` |
| Homepage sections | `app/page.tsx` + components it imports |
| Service page content | `app/services/<slug>/page.tsx` + shared `components/Service*.tsx` |
| Site-wide metadata / JSON-LD | `app/layout.tsx`, `High_Caliber_Roofs_config.json` |
| New page SEO | Add `data/seo/<path>.md`, add route + `generatePageMetadata` in layout |
| Blog / FAQ content | **[docs/CONTENT_PAGES.md](./docs/CONTENT_PAGES.md)** — `app/blog/page.tsx`, `app/faq/page.tsx`, matching `data/seo/*.md` |
| Form behavior | `ContactForm.tsx`, `QuoteModal.tsx`, `app/api/contact/route.ts` |

---

For Next.js platform docs, see [Next.js documentation](https://nextjs.org/docs).
