/** Prefixează link-urile interne cu `base` din astro.config (ex. /site-informatica pe GitHub Pages). */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const u = (path: string) =>
  /^([a-z]+:|#)/i.test(path) ? path : `${base}${path.startsWith('/') ? path : `/${path}`}`;
