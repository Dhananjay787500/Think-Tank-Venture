# Hostinger Deployment Guide — thinktankventure.in

This guide walks you through putting the static site live on **Hostinger** shared hosting, step by step, assuming no prior server experience.

> The site is 100% static — there is **no backend, no database, no PHP**. You only upload the files inside the `dist/` folder.

---

## Step 0 — Build the production files (on your PC)

Open the project folder in Windsurf/VS Code, open the terminal, and run:

```bash
npm run build
```

This creates a `dist/` folder containing the finished website. **Everything in `dist/` is what gets uploaded** — not the whole project.

> Already done for you: the domain `thinktankventure.in` is baked into the build (canonical URLs, sitemap, robots.txt).

---

## Step 1 — Log in to Hostinger

1. Go to https://hpanel.hostinger.com and sign in.
2. Open your hosting plan → **Websites** → select your domain/site.

## Step 2 — Upload files (pick ONE method)

### Method A — File Manager (easiest, no extra software)

1. In hPanel go to **Files → File Manager**.
2. Open the `public_html` folder (this is your website's root).
3. **Delete the default files** inside `public_html` if it's a fresh site (usually `default.php` or `index.html` placeholder — keep nothing you need).
4. Click **Upload** → upload the **contents** of your local `dist/` folder:
   - Upload `index.html`, all folders (`logo/`, `_astro/`, etc.), `favicon.svg`, `robots.txt`, `sitemap-index.xml`, `sitemap-0.xml`.
   - Do **not** upload the `dist` folder itself as a subfolder — the *contents* go directly into `public_html`.
5. If your File Manager can't upload a folder at once, zip `dist/` contents, upload the zip, then **Extract** it in `public_html`.

### Method B — FTP (good for large uploads / repeated deploys)

1. hPanel → your site → **Files → FTP Accounts** — note the FTP host, username, and password.
2. Install [FileZilla](https://filezilla-project.org) (free).
3. Connect, open `public_html` on the remote side, and drag **everything inside** your local `dist/` folder into it.
4. Ensure remote files end up at `public_html/index.html`, `public_html/logo/...`, etc.

### Method C — Git deployment (if your plan shows "Git" in hPanel)

Some Hostinger plans support **Git → Deploy website**. If you see it:

1. Push this project to a GitHub repo first (see README "GitHub upload").
2. hPanel → **Git** → connect the repo.
3. Set **Build command:** leave empty (no build needed — but `dist/` must be committed or use a build step `npm run build` with publish dir `dist` if the UI offers it).

> If Git deployment isn't available on your plan, use Method A or B — it's a one-time upload.

---

## Step 3 — Connect the domain thinktankventure.in

**If you bought the domain from Hostinger:**
- hPanel → **Domains** → your domain should already point to the hosting. Nothing to do.

**If the domain is registered elsewhere:**
- At your registrar, set **nameservers** to Hostinger's (shown in hPanel → Domains), **or**
- Create an **A record** for `@` → your hosting IP (shown in hPanel → Hosting → Dashboard → "Website IP address"), and a **CNAME** for `www` → `thinktankventure.in`.

## Step 4 — Enable free SSL

- hPanel → your site → **Security → SSL** → install the **free Let's Encrypt** certificate.
- Force HTTPS if offered. Your site will then load at `https://thinktankventure.in`.

## Step 5 — Verify

- [ ] `https://thinktankventure.in` loads the homepage
- [ ] `https://thinktankventure.in/services`, `/industries`, `/about`, `/careers`, `/contact`, `/privacy` all work
- [ ] Logo, fonts, and animations display correctly
- [ ] Mobile menu works (test on your phone)
- [ ] `https://thinktankventure.in/sitemap-index.xml` returns XML

---

## Contact form on Hostinger

The form is preconfigured to submit to the Formspree endpoint in `src/config/site.ts`, so submissions are delivered to the connected Formspree inbox/dashboard. To change the endpoint:

1. Create or open your form at https://formspree.io and copy the form ID or endpoint URL.
2. Rebuild locally with the override set, then re-upload `dist/`:

```bash
# Windows PowerShell
$env:PUBLIC_FORMSPREE_ID="your_form_id"; npm run build
# or create a .env file containing: PUBLIC_FORMSPREE_ID=your_form_id
```

3. Upload the new `dist/` contents again (overwrite old files).

> Since the site is static, environment variables are baked in at **build time** — setting them on Hostinger has no effect. Always rebuild locally, then upload.

---

## Updating the site later

1. Make changes → `npm run build`
2. Upload the new `dist/` contents again (overwrite everything).

## Troubleshooting

| Problem | Fix |
| ------- | --- |
| Blank page / 404 on subpages | Make sure files went into `public_html` directly, not `public_html/dist/` |
| Styles look broken | Hard-refresh (Ctrl+F5); check `_astro/` folder uploaded completely |
| Domain shows Hostinger default page | Files aren't in `public_html`, or domain isn't pointed to this hosting plan |
| Form does nothing | Check the endpoint in `src/config/site.ts`, confirm the Formspree form is active, and rebuild/re-upload `dist/` |
| Old content still shows | Clear browser cache; Hostinger may cache briefly |
