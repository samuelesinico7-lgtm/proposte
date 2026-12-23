import misure from './data/misure.json';

const B = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Indirizzo interno, corretto anche se il sito sta in una sottocartella. */
export const u = (p: string) => B + p;

export const foto = (n: string) => {
  const m = (misure as Record<string, { w: number; h: number; l: number[] }>)[n];
  if (!m) throw new Error('Immagine mancante: ' + n);
  return { ...m, src: u(`/img/${n}-${m.l.at(-1)}.webp`), srcset: m.l.map((w) => `${u(`/img/${n}-${w}.webp`)} ${w}w`).join(', ') };
};

import { coppie } from './data/dati';
/** Percorso senza la cartella del sito. */
const nudo = (p: string) => (p.startsWith(B) ? p.slice(B.length) : p) || '/';
export const lingua = (p: string): 'it' | 'en' => (nudo(p).startsWith('/en/') ? 'en' : 'it');
/** La stessa pagina nell'altra lingua; se non esiste, la home. */
export const altra = (p: string) => { const q = nudo(p), i = lingua(p) === 'en' ? 1 : 0; return coppie.find((c) => c[i] === q)?.[1 - i] ?? (i ? '/' : '/en/'); };
