# Hosting Guide — thinktankventure.in on Google (Firebase Hosting)

This guide walks you through launching the website on **Firebase Hosting** (Google's static
hosting service) with your domain **thinktankventure.in**. No prior experience needed —
approximate time: 30–45 minutes.

> Alternatives: the same `dist/` folder also works on Vercel, Netlify, or GitHub Pages —
> see [DEPLOYMENT.md](DEPLOYMENT.md). Firebase is used here because you asked for Google.

---

## Part 1 — Before you deploy (2 minutes)

The site needs to know its real domain so canonical links, sitemap, and share previews are correct.

### 1.1 Update the site URL

Open `astro.config.mjs` and change:

```js
site: process.env.SITE_URL ?? 'https://www.example.com',
```

to:

```js
site: 'https://thinktankventure.in',
```

### 1.2 Create your environment file

Copy `.env.example` to `.env` and fill in your details:

```bash
copy .env.example .env        # Windows
# or: cp .env.example .env    # Mac/Linux
```

`.env` should contain at least:

```env
PUBLIC_SITE_URL="https://thinktankventure.in"
PUBLIC_COMPANY_NAME="Think Tank Venture"
PUBLIC_SUPPORT_EMAIL="hr@thinktankventure.in"
PUBLIC_PHONE="+91 92725 75429"
PUBLIC_LOCATION="Office No: 603, 7th Floor, Opposite Zensar Company, Pune"
PUBLIC_LINKEDIN="https://www.linkedin.com/company/thinktank-venture/home/"

# Optional: connect the contact form (see DEPLOYMENT.md → Contact form)
PUBLIC_FORMSPREE_ID=""
```

### 1.3 Test the production build locally

```bash
npm run build
npm run preview
```

Open http://localhost:4321 and click through all pages. If everything looks right, continue.

---

## Part 2 — Create the Firebase project

1. Go to https://console.firebase.google.com and sign in with your Google account.
2. Click **Add project** (or **Create a project**).
3. Name it e.g. `thinktankventure` → Continue.
4. Disable **Google Analytics** (optional for a static site) → **Create project**.
5. Wait ~30 seconds, then you'll land on the project dashboard.

## Part 3 — Install Firebase tools on your computer

Open a terminal **in the project folder** (the same folder as `package.json`):

```bash
npm install -g firebase-tools
firebase login
```

A browser window opens — sign in with the **same Google account** that owns the Firebase project
and click **Allow**.

## Part 4 — Initialize Firebase Hosting

Still in the project folder:

```bash
firebase init hosting
```

Answer the prompts:

| Prompt | Answer |
| ------ | ------ |
| "Are you ready to proceed?" | **Y** |
| "What do you want to use as your public directory?" | `dist` |
| "Configure as a single-page app?" | **No** (our site has real pages) |
| "Set up automatic builds with GitHub?" | **No** (for now) |

This creates two files: `firebase.json` and `.firebaserc`. You're done with setup.

## Part 5 — Deploy the website

```bash
npm run build
firebase deploy --only hosting
```

When it finishes you'll see a URL like:

```
Hosting URL: https://thinktankventure.web.app
```

Open it — your website is live on Google's servers.

> Every time you change the site: `npm run build` then `firebase deploy --only hosting`.

---

## Part 6 — Connect your domain thinktankventure.in

1. In the Firebase console, open your project → **Build → Hosting**.
2. You'll see your site (`thinktankventure`) → click the **⋮** or **Add custom domain**
   (wording varies slightly by console version).
3. Enter: `thinktankventure.in` → **Continue**.
4. Firebase will show you **DNS records** to add at your domain registrar.

### Where is your domain registered?

`thinktankventure.in` is an Indian domain — likely registered at **GoDaddy, Hostinger,
BigRock, GoDaddy/Namecheap reseller, or the .IN registry partner**. Log in to that registrar,
find **DNS Management / Name Servers / DNS Records**, and add what Firebase shows — typically:

- **A records** pointing the apex domain (`@`) to Firebase's IPs (Firebase gives you 2 IPs like `199.36.158.100`)
- A **TXT record** for domain verification
- Optionally a **CNAME** for `www` → `thinktankventure.web.app`

> DNS changes can take **minutes to 48 hours** to propagate. Firebase shows a "Pending"
> status until verification completes — that's normal.

### Also add www → apex redirect (recommended)

In Firebase Hosting console you can add `www.thinktankventure.in` as a second custom domain —
Firebase will prompt for a CNAME record. Visitors typing `www.` will reach the same site.

---

## Part 7 — Final checklist

- [ ] `astro.config.mjs` → `site: 'https://thinktankventure.in'`
- [ ] `.env` created with real company details
- [ ] `npm run build` succeeds locally
- [ ] `firebase deploy --only hosting` completes
- [ ] `https://thinktankventure.web.app` loads correctly
- [ ] Custom domain added in Firebase console
- [ ] DNS records added at registrar
- [ ] `https://thinktankventure.in` loads (may take up to 48h for DNS)
- [ ] `https://thinktankventure.in/sitemap-index.xml` is reachable
- [ ] Test the contact form (configure Formspree — see DEPLOYMENT.md)

---

## Updating the site later

```bash
# make your edits, then:
npm run build
firebase deploy --only hosting
```

That's it — no server to manage, no monthly hosting bill beyond Firebase's free tier
(10 GB storage + 360 MB/day bandwidth free — far more than this site needs).

## Troubleshooting

| Problem | Fix |
| ------- | --- |
| `firebase: command not found` | Re-run `npm install -g firebase-tools`, restart terminal |
| Deploy asks for project | Run `firebase use --add` and pick your project |
| Domain stuck "Pending" | Check DNS records match exactly what Firebase showed; wait up to 48h |
| `www` doesn't work | Add `www.thinktankventure.in` as a second custom domain in Firebase |
| Old content showing | Hard-refresh (Ctrl+F5) or wait a few minutes for CDN cache |
