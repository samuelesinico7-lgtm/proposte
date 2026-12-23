// Cinematica di un quattro tempi in sezione. Misure in unità del disegno (viewBox 600 × 880).
export const O = { x: 300, y: 640 };
export const R = 70; // raggio di manovella
export const L = 215; // lunghezza della biella
export const CIELO = 62; // dal perno al cielo del pistone
export const TILT = 21.1; // inclinazione delle valvole, in gradi
export const FASI = ['Aspirazione', 'Compressione', 'Scoppio', 'Scarico'];
const rad = Math.PI / 180;

const alzata = (gradi: number, picco: number) => {
  const d = ((((gradi - picco) / 2 + 180) % 360) + 360) % 360 - 180; // angolo dell'albero a camme
  return { d, h: Math.abs(d) < 60 ? 16 * Math.cos((Math.PI * d) / 120) ** 2 : 0 };
};

/** Posizione di ogni pezzo per un angolo di manovella (0-720 gradi). */
export function stato(gradi: number) {
  const g = ((gradi % 720) + 720) % 720, s = Math.sin(g * rad), c = Math.cos(g * rad);
  const perno = { x: O.x + R * s, y: O.y - R * c };
  const y = O.y - (R * c + Math.sqrt(L * L - R * R * s * s));
  return { fase: Math.floor(g / 180), manovella: g % 360, perno, biella: -Math.asin((R * s) / L) / rad, pistone: y, cielo: y - CIELO, asp: alzata(g, 110), sca: alzata(g, 610), avanti: (g % 180) / 180 };
}

/** Profilo della camma: cerchio di base 24, alzata 16, lobo verso il basso. */
export const camma = Array.from({ length: 72 }, (_, i) => {
  const a = i * 5 - 180, r = 24 + (Math.abs(a) < 60 ? 16 * Math.cos((Math.PI * a) / 120) ** 2 : 0);
  return `${(r * Math.sin(a * rad)).toFixed(1)},${(r * Math.cos(a * rad)).toFixed(1)}`;
}).join(' ');
