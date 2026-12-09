# Think Tank Venture — Corporate Website

A premium, fully static marketing website for a professional **data annotation and AI data services** company. Built with [Astro](https://astro.build) (Static Site Generation), TypeScript, and a custom CSS design system with lightweight CSS/SVG 3D visuals.

> **Live preview:** run `npm run dev` and open http://localhost:4321

---

## Features

- **7 pages** — Home, Services, Industries, About, Careers, Contact, Privacy Policy
- **Responsive** — mobile-first layouts verified at 375 / 768 / 1024 / 1440 px
- **3D-style visuals** — floating annotation bounding boxes, neural-network SVG, CSS 3D cube, particle canvas, glassmorphism cards (no heavy WebGL dependency; fast on low-end devices)
- **SEO ready** — unique titles/descriptions, canonical URLs, Open Graph + Twitter cards, XML sitemap, robots.txt, JSON-LD Organization schema, semantic HTML
- **Accessible** — skip link, ARIA labels, focus styles, `prefers-reduced-motion` support
- **Contact form** — client-side validation, honeypot spam protection, loading/success/error states, Formspree-powered (with graceful `mailto:` fallback)
- **Fast** — static HTML output, system font stack + two Google fonts, minimal JS (~few KB)

## Tech stack

| Layer    | Choice                                        |
| -------- | --------------------------------------------- |
| Framework| Astro 5 (SSG, zero client JS by default)      |
| Language | TypeScript (strict)                           |
| Styling  | Custom CSS design tokens + scoped `<style>`   |
| Icons    | Inline SVG set (Lucide-style, `Icon.astro`)   |
| 3D       | CSS 3D transforms + SVG + canvas particles    |
| Forms    | Formspree (default endpoint configured, env-overridable) |
| Deploy   | Vercel / Netlify / GitHub Pages               |

## Project structure

```
├── public/
│   ├── logo/think-tank-venture-logo.png  # Brand logo
│   ├── favicon.svg            # Browser favicon
│   ├── og-image.svg           # Social share image
│   └── robots.txt
├── src/
│   ├── components/            # Navbar, Footer, HeroScene, cards, visuals
│   ├── config/site.ts         # Company info + env-driven settings
│   ├── data/content.ts        # All marketing copy (services, industries, jobs…)
│   ├── layouts/BaseLayout.astro
│   ├── pages/                 # index, services, industries, about, careers, contact, privacy
│   └── styles/                # global.css (design system) + animations.css
├── docs/                      # INSTALLATION, CUSTOMIZATION, DEPLOYMENT, CONTENT-GUIDE
├── .github/workflows/deploy.yml  # GitHub Pages deployment
├── .env.example               # Environment variable template
└── astro.config.mjs
```

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
```

Production build & preview:

```bash
npm run build
npm run preview    # http://localhost:4321
```

Quality checks:

```bash
npm run check      # Astro/TypeScript diagnostics
npm run lint       # ESLint
npm run format     # Prettier
```

## Configuration

Everything business-specific lives in **two files** — you rarely need to touch components:

- `src/config/site.ts` + `.env.example` — company name, email, phone, location, LinkedIn, Formspree endpoint override
- `src/data/content.ts` — services, industries, workflow, values, job listings
- `public/logo/think-tank-venture-logo.png` — logo artwork

See **[docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md)** for step-by-step branding instructions, **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)** for Vercel / Netlify / GitHub Pages, and **[docs/HOSTINGER.md](docs/HOSTINGER.md)** for deploying to Hostinger shared hosting.

## Contact form setup

The contact form is already connected to the Formspree endpoint configured in `src/config/site.ts`. To use a different form:

1. Create a free form at [formspree.io](https://formspree.io) and copy your form ID or endpoint URL.
2. Set `PUBLIC_FORMSPREE_ID=your_id` or `PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/your_id` in `.env` (or your host's env vars).
3. Rebuild and redeploy.

If form delivery is not configured, the form falls back to a pre-filled `mailto:` link. Details: **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md#contact-form)**.

## GitHub upload

```bash
git init
git add .
git commit -m "Initial production-ready website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Testing report (verified locally)

| Check | Result |
| ----- | ------ |
| `npm run build` | ✅ 7 pages + sitemap generated |
| `npx astro check` | ✅ 0 errors, 0 warnings |
| All routes HTTP 200 | ✅ `/`, `/services`, `/industries`, `/about`, `/careers`, `/contact`, `/privacy` |
| SEO meta / OG / canonical / JSON-LD | ✅ present on every page |
| Sitemap + robots.txt | ✅ generated |
| Mobile nav, form validation, honeypot | ✅ implemented (client-side) |
| `prefers-reduced-motion` | ✅ animations disabled, content visible |

*Note: `public/favicon.svg` is a generic app icon; replace it with a mark derived from your logo for best results (see CUSTOMIZATION.md).*
