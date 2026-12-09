# Deployment Guide

The site builds to plain static HTML in `dist/` — it works on any static host.

## Prerequisites

```bash
npm run build    # produces dist/
```

Set your real domain first (see "Domain configuration" below).

## Domain configuration (do this once)

1. `.env` → `PUBLIC_SITE_URL=https://www.yourdomain.com`
2. `astro.config.mjs` → `site: 'https://www.yourdomain.com'`
3. `public/robots.txt` → update the `Sitemap:` URL

Canonical URLs, sitemap, and Open Graph tags all use these values.

---

## A. Vercel (recommended — easiest)

1. Push the repo to GitHub.
2. Go to https://vercel.com → **Add New → Project** → import the repo.
3. Vercel auto-detects Astro. Build settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. **Environment Variables** → add:
   - `PUBLIC_SITE_URL` = `https://www.yourdomain.com`
   - `PUBLIC_COMPANY_NAME`, `PUBLIC_SUPPORT_EMAIL`, `PUBLIC_PHONE`, `PUBLIC_LOCATION`, `PUBLIC_LINKEDIN` (as needed)
   - `PUBLIC_FORMSPREE_ID` (see Contact form below)
5. **Deploy.** Connect your domain under **Project → Settings → Domains**.

## B. Netlify

1. Push the repo to GitHub.
2. https://app.netlify.com → **Add new site → Import an existing project**.
3. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. **Site settings → Environment variables** → add the same `PUBLIC_*` variables.
5. **Deploy site.** Add your custom domain under **Domain management**.

## C. GitHub Pages

A ready-made workflow is included at `.github/workflows/deploy.yml`.

1. Push the repo to GitHub.
2. Repo → **Settings → Pages → Source: GitHub Actions**.
3. Set environment variables used by the workflow if needed (the workflow builds with `BASE=/<repo-name>` automatically for project sites).
4. Push to `main` — the workflow builds and deploys `dist/` automatically.
5. Site will be live at `https://<user>.github.io/<repo-name>/`.

> **Custom domain on Pages:** add a `CNAME` file in `public/` with your domain, set `BASE=/` (remove the BASE line in the workflow), and update `SITE_URL`. Add the `A`/`CNAME` records at your DNS provider.

---

## Contact form

The form is preconfigured to submit to the Formspree endpoint defined in `src/config/site.ts`. If form delivery is not configured, it gracefully falls back to a pre-filled `mailto:` link to your support email.

### Override the form endpoint

1. Create a free account at https://formspree.io → **New form**.
2. Copy your form endpoint ID (the part after `/f/`) or full endpoint URL.
3. Set the environment variable:

   | Platform  | Where |
   | --------- | ----- |
   | Local     | `.env` → `PUBLIC_FORMSPREE_ID=abc123` or `PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/abc123` |
   | Vercel    | Project → Settings → Environment Variables |
   | Netlify   | Site → Site settings → Environment variables |
   | GH Pages  | Repo → Settings → Secrets and variables → Actions → `PUBLIC_FORMSPREE_ID` (add to workflow `env:`) |

4. Rebuild and redeploy.

### Alternatives

- **Formspree alternative endpoints:** set `PUBLIC_FORMSPREE_ENDPOINT` to any endpoint that accepts `POST` with `multipart/form-data` or `application/x-www-form-urlencoded` and returns 2xx (e.g., Web3Forms, Basin, Getform).
- **No backend at all:** clear `defaultFormspreeEndpoint` in `src/config/site.ts` and do not set the env vars — the form shows your support email with a pre-filled message.

The form includes: required-field validation, email format validation, phone format check, loading state, success/error messages, and a hidden honeypot field for spam.

## Post-deploy checklist

- [ ] All 7 pages load (`/`, `/services`, `/industries`, `/about`, `/careers`, `/contact`, `/privacy`)
- [ ] Logo + favicon display
- [ ] Contact form submits (or mailto fallback works)
- [ ] `https://yourdomain.com/sitemap-index.xml` is reachable
- [ ] Open Graph preview looks right (test with https://www.opengraph.xyz)
- [ ] Mobile menu works at <1024px width
