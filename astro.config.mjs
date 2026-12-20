// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Schimbați cu domeniul final la publicare
  site: 'https://stiinte.ulbsibiu.ro',
  vite: { plugins: [tailwindcss()] },
});
