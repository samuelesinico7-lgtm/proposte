import { defineConfig } from 'astro/config';
import fs from 'node:fs';

/** Scrive sitemap.xml con tutte le pagine costruite, schede comprese. */
const mappa = { name: 'mappa', hooks: { 'astro:build:done': ({ dir, pages }) => { const o = process.env.SITO || SITO, b = (process.env.BASE || '/').replace(/\/?$/, '/'); fs.writeFileSync(new URL('sitemap.xml', dir), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter((p) => !/404|privacy/.test(p.pathname)).map((p) => `<url><loc>${o}${b}${p.pathname}</loc></url>`).join('')}</urlset>`); } } };

const SITO = 'https://www.vicenzazanzariere.it';

export default defineConfig({
  integrations: [mappa],
  site: process.env.SITO || SITO,
  base: process.env.BASE || '/',
  trailingSlash: 'always',
  compressHTML: false,
  build: { format: 'directory', inlineStylesheets: 'never', assets: 'assets' },
  devToolbar: { enabled: false },
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4'] } },
});
