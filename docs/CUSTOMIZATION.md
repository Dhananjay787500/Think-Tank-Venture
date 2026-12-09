# Customization Guide

Everything you need to rebrand the site is in **three places**. You do not need to edit page components for normal changes.

## 1. Company information & contact details

**File:** `src/config/site.ts` (or override with `.env` — see `.env.example`)

```ts
name:        'Think Tank Venture' → PUBLIC_COMPANY_NAME
email:       'hello@example.com'   → PUBLIC_SUPPORT_EMAIL
phone:       '+1 (555) 000-0000'   → PUBLIC_PHONE
location:    'San Francisco, CA'   → PUBLIC_LOCATION
linkedin:    'https://…'           → PUBLIC_LINKEDIN
hours:       'Mon – Fri …'         → PUBLIC_BUSINESS_HOURS
```

> Tip: set values in `.env` instead of editing code — nothing secret, but it keeps `site.ts` clean. `.env` is git-ignored.

The company name also appears inside the logo SVG text — update it in `public/logo/logo.svg` if you change the name.

## 2. Logo & favicon

- **Logo:** the current logo is `public/logo/think-tank-venture-logo.png` (transparent mark), referenced in `src/components/Navbar.astro` and `src/components/Footer.astro` alongside a text wordmark.
  - To replace it, add your file to `public/logo/` and update the `src` in both components.
  - Prefer SVG or PNG **with transparency** so it sits cleanly on both light and dark backgrounds.
- **Favicon:** replace `public/favicon.svg` (keep it square, simple, recognizable at 16×16).
- **Social share image:** replace `public/og-image.svg` (1200×630 recommended).

## 3. Brand colors

Colors are CSS variables in `src/styles/global.css` under `:root`. The palette is a navy + indigo→cyan gradient:

| Variable | Used for |
| -------- | -------- |
| `--brand-500/600` | Primary buttons, links, accents |
| `--grad-brand` | Button gradients, highlights, logo gradient |
| `--grad-text` | Gradient headline text |
| `--ink-900` | Dark sections |
| `--bg`, `--surface`, `--border` | Page/card backgrounds |

To rebrand, update the `--brand-*` scale and the three gradient variables. Everything else (cards, buttons, badges) follows automatically.

## 4. Page content

**File:** `src/data/content.ts` — all marketing copy lives here:

- `services` — the 6 service cards + detailed sections on `/services`
- `industries` — the 6 industry sections on `/industries`
- `workflow` — the 5-step process on the homepage
- `values` — the "Why choose us" cards
- `jobs`, `jobCategories` — careers listings (marked as samples — update when you have real openings)

Page-specific copy (headlines, hero text) is directly in each file under `src/pages/`.

## 5. Contact form

See [DEPLOYMENT.md](DEPLOYMENT.md#contact-form). The endpoint is configured in `src/config/site.ts` and can be overridden with env vars.

## 6. SEO

- `site` URL: `PUBLIC_SITE_URL` in `.env` **and** `site:` in `astro.config.mjs` — set both to your real domain.
- Per-page titles/descriptions: the `title`/`description` props passed to `<BaseLayout>` in each `src/pages/*.astro`.
- `robots.txt` sitemap URL — update the domain in `public/robots.txt`.

## 7. Adding a page

1. Create `src/pages/newpage.astro` using `BaseLayout` (copy `about.astro` as a template).
2. Navigation links live in `src/config/site.ts` → `navLinks`.
3. Rebuild — the sitemap updates automatically.
