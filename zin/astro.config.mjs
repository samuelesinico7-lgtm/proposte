import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITO || 'http://www.zinfiorenzo.it',
  base: process.env.BASE || '/',
  trailingSlash: 'always',
  compressHTML: false,
  build: { format: 'directory', inlineStylesheets: 'never', assets: 'assets' },
  devToolbar: { enabled: false },
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4'] } },
});
