// Per rigenerare i campioni: rinominare src/pages/_prova.astro in prova.astro e avviare il server di sviluppo.
// Piastrelle del motore salvate come immagini: campioni del simulatore, pulsanti, fasce. Serve astro dev sulla porta 4821.
import { createRequire } from 'node:module'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import sharp from 'sharp'; const { chromium } = createRequire(import.meta.url)('playwright');
const Q = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), b = await chromium.launch(), p = await b.newPage(); await p.goto('http://localhost:4821/prova/'); await p.waitForFunction(() => window.pronta);
const T = await p.evaluate(() => window.piastrelle()); for (const [n, d] of Object.entries(T)) await sharp(Buffer.from(d.split(',')[1], 'base64')).webp({ quality: 78 }).toFile(`${Q}/public/img/p-${n}.webp`); console.log(Object.keys(T).join(' ')); await b.close();
