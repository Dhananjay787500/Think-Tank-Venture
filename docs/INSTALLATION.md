# Installation Guide

This guide assumes **no prior coding experience**. You'll need:

- **Node.js 20+** (the project includes `.nvmrc`; Node 22 LTS recommended) — https://nodejs.org
- **Git** — https://git-scm.com
- A code editor — [Windsurf](https://windsurf.com), VS Code, or similar

## 1. Open the project in Windsurf / VS Code

1. Unzip the project folder if needed.
2. Open Windsurf → **File → Open Folder** → select the `data-annotation-website` folder.
3. Open the integrated terminal: **Terminal → New Terminal** (`` Ctrl+` ``).

## 2. Install dependencies

```bash
npm install
```

This creates the `node_modules` folder (~1–2 min on first run).

## 3. Run the website locally

```bash
npm run dev
```

Open http://localhost:4321 in your browser. Keep the terminal running while you edit — the site reloads automatically.

## 4. Useful commands

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start local dev server with hot reload        |
| `npm run build`   | Create production static files in `dist/`     |
| `npm run preview` | Preview the production build locally          |
| `npm run check`   | TypeScript / Astro error check                |
| `npm run lint`    | Code style check (ESLint)                     |

## 5. Environment variables (optional)

Copy `.env.example` to `.env` to customize without editing code:

```bash
cp .env.example .env    # Windows PowerShell: copy .env.example .env
```

Then fill in your company name, email, phone, or Formspree endpoint override. See [DEPLOYMENT.md](DEPLOYMENT.md).

## Troubleshooting

- **`npm install` fails** — check Node version (`node -v`), delete `node_modules` and `package-lock.json`, then retry.
- **Port 4321 busy** — run `npm run dev -- --port 5000`.
- **Fonts not loading offline** — the site falls back to system fonts automatically; it still looks clean.
