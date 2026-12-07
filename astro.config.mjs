// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://thinktankventure.in', // TODO: replace with your production domain
  // Set BASE=/your-repo-name for GitHub Pages project sites, or leave unset for Vercel/Netlify/custom domains.
  base: process.env.BASE ?? '/',
  trailingSlash: 'never',
  integrations: [sitemap()],
});
