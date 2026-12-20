// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Pe GitHub Pages, workflow-ul setează SITE_URL și BASE_PATH (ex. /site-informatica).
// Local și pe un domeniu propriu, site-ul rulează la rădăcină.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://stiinte.ulbsibiu.ro',
  base: process.env.BASE_PATH ?? '/',
  vite: { plugins: [tailwindcss()] },
});
