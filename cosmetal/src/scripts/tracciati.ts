// Dai punti dei motivi (quadrato 100 × 100) ai tracciati SVG.
import dati from '../data/motivi.json';
export type Motivo = keyof typeof dati;
export type Forma = [number, number][];
export const forme = (m: Motivo) => dati[m] as unknown as Forma[];
export const traccia = (p: Forma, k = 1, kk = k, dx = 0, dy = 0) => `M${p.map(([x, y]) => `${(x * k + dx).toFixed(1)} ${(y * kk + dy).toFixed(1)}`).join('L')}Z`;
