# Content pages: Blog & FAQ (developer guide)

This doc is for anyone extending the **Blog** (`/blog`) or **FAQ** (`/faq`) sections. Both routes are scaffolded as placeholder pages so you can drop in real content without restructuring the app.

## Quick reference

| Page | Route | Page component | SEO (meta title, description, OG) |
|------|--------|----------------|-------------------------------------|
| Blog | `/blog` | `app/blog/page.tsx` | `data/seo/blog.md` |
| FAQ | `/faq` | `app/faq/page.tsx` | `data/seo/faq.md` |

Navigation: **About** dropdown and footer **Company** links are defined in **`lib/load-data.ts`** (`navigation` and `footer.sections`).

Sitemap: **`app/sitemap.ts`** — add or adjust `changeFrequency` / `priority` if publishing cadence changes.

## How SEO markdown works

Files under **`data/seo/`** use a simple key-value format (see existing files):

```text
**title**: Page title for <title>
**description**: Meta description
**keywords**: Comma-separated keywords
**ogTitle**: Open Graph title
**ogDescription**: Open Graph description
**ogImage**: /images/your-image.webp
```

**`lib/load-seo.ts`** reads these with `loadSEO('<slug>')`. Each page calls **`generatePageMetadata('<slug>')`** in `export const metadata` (same slug as the filename without `.md`).

- Use **site-relative** image paths for `ogImage` (e.g. `/images/...webp`).
- After changing SEO files, verify **`alternates.canonical`** in `generatePageMetadata` matches the live URL (it uses the slug: `/blog`, `/faq`).

## Page layout pattern (blog & FAQ)

Both pages follow the same structure:

1. **`Hero`** — title, subtitle, `backgroundImage`, phone, `quoteLink`, `height="small"`.
2. **Main `<section>`** — replace the dashed “coming soon” card with your content (accordion FAQ, MDX, CMS-driven list, etc.).
3. **`FinalCTA`** — pulls `title`, `description`, `backgroundImage` from **`loadSiteData()`** (`finalCTA` in `lib/load-data.ts`).

Shared imports: `loadSiteData`, `generatePageMetadata`, `Hero`, `FinalCTA`.

## Implementing FAQ content

**Option A — Static in React**  
Replace the placeholder block in **`app/faq/page.tsx`** with your markup (e.g. `<details>`/`<summary>` or a small accordion component in `components/`).

**Option B — Markdown / MDX**  
Add `next-mdx-remote` or the MDX loader, create `content/faq/*.mdx`, and render from the FAQ page (or a server component that reads the filesystem).

**Option C — Headless CMS**  
Fetch FAQs in the page (Server Component) or via `generateStaticParams` if you add dynamic routes later (e.g. `/faq/[slug]`).

**Schema (optional SEO)**  
For rich results, add **FAQPage** JSON-LD in **`app/faq/layout.tsx`** (mirror how service layouts add `Service` schema) with a `mainEntity` array of `Question` / `Answer` items.

## Implementing blog content

The blog is also a single route today (**`/blog`**).

**Listing + posts** typical next steps:

- **`/blog`** — list of posts (from MDX files, CMS, or `fetch`).
- **`/blog/[slug]`** — dynamic segment + `generateStaticParams` for static generation.
- Per-post SEO: either **`data/seo/blog/<slug>.md`** extended convention, or metadata exported from each MDX file.

Keep **`data/seo/blog.md`** for the **index** listing page until you split metadata.

## Assets

Hero and OG images live in **`public/images/`**. Prefer **WebP**, descriptive filenames, and update **`ogImage`** in the matching `data/seo/*.md` when you change hero art.

## Related code

- **Header dropdown**: `components/Header.tsx` uses `siteData.navigation` from layout.
- **Root layout**: `app/layout.tsx` passes `navigation` and wires global scripts.
- **Types**: `types/site-data.ts` — `MenuItem` (`subItems` for dropdowns).

If you add routes, remember **`app/sitemap.ts`** and, if needed, **`public/llms.txt`** for discoverability.
