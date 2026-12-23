import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITO || 'https://www.tecnorettifica.it',
  base: process.env.BASE || '/',
  trailingSlash: 'always',
  compressHTML: false,
  build: { format: 'directory', inlineStylesheets: 'never', assets: 'assets' },
  devToolbar: { enabled: false },
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4'] } },
});
