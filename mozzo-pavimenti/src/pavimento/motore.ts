// Genera il pavimento: pezzi di marmo veri e propri (poligoni), non un'immagine ripetuta. Misure in millimetri.
import { Delaunay } from 'd3-delaunay';
export type C2 = CanvasRenderingContext2D;
export const caso = (s: number) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
export const tela = (w: number, h = w) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const varia = (h: string, k: number, t = 0) => { const [r, g, b] = rgb(h); const f = (v: number, d = 0) => Math.max(0, Math.min(255, Math.round(v * (1 + k) + d))); return `rgb(${f(r, t)} ${f(g)} ${f(b, -t)})`; };

export interface Pezzo { p: Float32Array; x: number; y: number; r: number; k: number; v: number; t: number }
type Classe = [raggio: number, tentativi: number];
const GRANE: Record<string, { lato: number; classi: Classe[] }> = {
  fine: { lato: 700, classi: [[5.2, .1], [3.9, .4], [2.9, 1.2], [2, 2.6]] },
  media: { lato: 1100, classi: [[12, .12], [8.6, .3], [6, .9], [4.2, 1.8], [2.8, 3]] },
  grossa: { lato: 1600, classi: [[22, .2], [16, .4], [11, .8], [7.2, 1.6], [4.6, 2.6]] },
  ciottoli: { lato: 1700, classi: [[25, .9], [20, 1.4], [15, 1.8], [10, 2.2]] },
  ghiaino: { lato: 700, classi: [[5.4, 1.2], [4, 1.8], [2.8, 2.6]] },
};
const memoria = new Map<string, Pezzo[]>();
// Posa per lancio: dal pezzo più grande al più piccolo, senza sovrapporsi, su una piastrella che si ripete senza giunte.
export function pezzi(grana: string, seme = 1): Pezzo[] {
  const chiave = grana + seme; const gia = memoria.get(chiave); if (gia) return gia;
  const { lato: L, classi } = GRANE[grana], R = caso(seme * 977 + grana.length * 31), tondi = grana === 'ciottoli' || grana === 'ghiaino', out: Pezzo[] = [];
  const cella = classi[0][0] * 1.4, n = Math.max(1, Math.floor(L / cella)), c = L / n, griglia: number[][] = Array.from({ length: n * n }, () => []); const max = classi[0][0] * 1.15;
  for (const [r0, q] of classi) {
    const lanci = Math.round((L * L * q) / (Math.PI * r0 * r0));
    for (let i = 0; i < lanci; i++) {
      const x = R() * L, y = R() * L, r = r0 * (.82 + R() * .33), a = Math.ceil((r + max) / c), gx = Math.floor(x / c), gy = Math.floor(y / c); let ok = true;
      for (let j = -a; j <= a && ok; j++) for (let k = -a; k <= a && ok; k++) for (const o of griglia[((gy + j + n) % n) * n + ((gx + k + n) % n)]) {
        const e = out[o]; let dx = Math.abs(e.x - x), dy = Math.abs(e.y - y); if (dx > L / 2) dx = L - dx; if (dy > L / 2) dy = L - dy; const d = (e.r + r) * .9; if (dx * dx + dy * dy < d * d) { ok = false; break; }
      }
      if (!ok) continue;
      let p: Float32Array;
      if (tondi) { const m = 9, al = .66 + R() * .3, g = R() * 3.14, cg = Math.cos(g), sg = Math.sin(g); p = new Float32Array(m * 2); for (let h = 0; h < m; h++) { const t = (h / m) * 6.283, q2 = 1.04 + R() * .1, u = Math.cos(t) * r * q2, v = Math.sin(t) * r * al * q2; p[h * 2] = u * cg - v * sg; p[h * 2 + 1] = u * sg + v * cg; } }
      else { const m = 4 + Math.floor(R() * 4), g = R() * 6.283, st = .72 + R() * .28, co = Math.cos(g), si = Math.sin(g); p = new Float32Array(m * 2); for (let h = 0; h < m; h++) { const t = ((h + (R() - .5) * .62) / m) * 6.283, q2 = 1.02 + R() * .22, u = Math.cos(t) * r * q2, v = Math.sin(t) * r * q2 * st; p[h * 2] = u * co - v * si; p[h * 2 + 1] = u * si + v * co; } }
      griglia[Math.min(n - 1, gy) * n + Math.min(n - 1, gx)].push(out.length); out.push({ p, x, y, r, k: R(), v: R(), t: R() });
    }
  }
  memoria.set(chiave, out); return out;
}
export const latoGrana = (g: string) => GRANE[g].lato;
const traccia = (c: C2, q: Pezzo, x: number, y: number, s: number, tondo: boolean, f = 1) => {
  const p = q.p, n = p.length; c.beginPath();
  if (tondo) { c.moveTo((x + (p[n - 2] + p[0]) / 2 * f) * s, (y + (p[n - 1] + p[1]) / 2 * f) * s); for (let i = 0; i < n; i += 2) { const j = (i + 2) % n; c.quadraticCurveTo((x + p[i] * f) * s, (y + p[i + 1] * f) * s, (x + (p[i] + p[j]) / 2 * f) * s, (y + (p[i + 1] + p[j + 1]) / 2 * f) * s); } }
  else { c.moveTo((x + p[0] * f) * s, (y + p[1] * f) * s); for (let i = 2; i < n; i += 2) c.lineTo((x + p[i] * f) * s, (y + p[i + 1] * f) * s); }
  c.closePath();
};
export const sceglitore = (m: [string, number][]) => { const tot = m.reduce((a, x) => a + x[1], 0); return (k: number) => { let v = k * tot; for (const [c, q] of m) { v -= q; if (v <= 0) return c; } return m[m.length - 1][0]; }; };
export function disegna(c: C2, q: Pezzo, x: number, y: number, s: number, col: string, stile: string, f = 1) {
  const tondo = stile === 'ciottoli' || stile === 'ghiaino', k = (q.v - .5) * (tondo ? .34 : .2), r = q.r * s;
  if (tondo) {
    traccia(c, q, x, y, s, true, f);
    if (r > 4) { const g = c.createRadialGradient((x - q.r * .3) * s, (y - q.r * .35) * s, r * .1, x * s, y * s, r * 1.15); g.addColorStop(0, varia(col, k + .2)); g.addColorStop(.6, varia(col, k)); g.addColorStop(1, varia(col, k - .38)); c.fillStyle = g; } else c.fillStyle = varia(col, k);
    c.fill(); return;
  }
  traccia(c, q, x, y, s, false, f); c.fillStyle = varia(col, k, (q.t - .5) * 10); c.fill();
  if (r > 7) { // venature e bordo del marmo, visibili solo da vicino
    c.save(); c.clip(); c.lineWidth = Math.max(.6, r * .07); c.strokeStyle = varia(col, k + (q.t > .5 ? .16 : -.16)); c.globalAlpha = .55; const a = q.t * 6.28, dx = Math.cos(a) * r * 1.3, dy = Math.sin(a) * r * 1.3, ox = Math.cos(a + 1.57) * r * (q.v - .5), oy = Math.sin(a + 1.57) * r * (q.v - .5);
    c.beginPath(); c.moveTo(x * s - dx + ox, y * s - dy + oy); c.quadraticCurveTo(x * s + oy * .8, y * s - ox * .8, x * s + dx + ox * .4, y * s + dy + oy * .4); c.stroke(); c.restore();
  }
}
let gr: HTMLCanvasElement | undefined;
export const rumore = () => { if (gr) return gr; const n = 256, t = tela(n), c = t.getContext('2d')!, d = c.createImageData(n, n), R = caso(7); for (let i = 0; i < n * n; i++) { const v = R() < .5 ? 0 : 255; d.data.set([v, v, v, 26 * R()], i * 4); } c.putImageData(d, 0, 0); return (gr = t); };
// Una piastrella del campo, alla scala s (pixel per mm).
export function campo(m: { fondo: string; marmi: [string, number][] }, grana: string, s: number, seme = 1): HTMLCanvasElement {
  const L = latoGrana(grana), t = tela(L * s), c = t.getContext('2d', { alpha: false })!, sc = sceglitore(m.marmi), S = t.width / L;
  c.fillStyle = m.fondo; c.fillRect(0, 0, t.width, t.height); c.fillStyle = c.createPattern(rumore(), 'repeat')!; c.fillRect(0, 0, t.width, t.height);
  for (const q of pezzi(grana, seme)) { const col = sc(q.k), e = q.r * 1.4; for (const ox of q.x < e ? [0, L] : q.x > L - e ? [0, -L] : [0]) for (const oy of q.y < e ? [0, L] : q.y > L - e ? [0, -L] : [0]) disegna(c, q, q.x + ox, q.y + oy, S, col, grana); }
  return t;
}
// Tessere accostate, per bordi, decori e scritte.
export function mosaico(col: string, s: number, seme = 3, passo = 13, fuga = '#d8d2c4'): HTMLCanvasElement {
  const n = 32, L = n * passo, t = tela(L * s), c = t.getContext('2d', { alpha: false })!, S = t.width / L, R = caso(seme), scuro = rgb(col).reduce((a, b) => a + b) < 250;
  c.fillStyle = scuro ? varia(col, .55, 6) : fuga; c.fillRect(0, 0, t.width, t.height);
  const px = new Float32Array((n + 1) * (n + 1) * 2); for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const a = j * (n + 1) + i, b = (j % n) * (n + 1) + (i % n); if (a !== b) { px[a * 2] = px[b * 2] + (i === n ? L : 0); px[a * 2 + 1] = px[b * 2 + 1] + (j === n ? L : 0); } else { px[a * 2] = (i + (R() - .5) * .62) * passo; px[a * 2 + 1] = (j + (R() - .5) * .62) * passo; } }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const q = [j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i], cx = q.reduce((a, k) => a + px[k * 2], 0) / 4, cy = q.reduce((a, k) => a + px[k * 2 + 1], 0) / 4, v = (R() - .5) * (scuro ? .5 : .2), f = .86;
    c.fillStyle = varia(col, v, (R() - .5) * 12);
    for (const ox of i === 0 ? [0, L] : i === n - 1 ? [0, -L] : [0]) for (const oy of j === 0 ? [0, L] : j === n - 1 ? [0, -L] : [0]) { c.beginPath(); q.forEach((k, h) => { const x = (cx + (px[k * 2] - cx) * f + ox) * S, y = (cy + (px[k * 2 + 1] - cy) * f + oy) * S; h ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fill(); }
  }
  return t;
}
// Lastre irregolari dell'opera incerta.
export function incerta(c: C2, W: number, H: number, s: number, m: { fondo: string; marmi: [string, number][] }, seme = 5, passo = 185) {
  const R = caso(seme), nx = Math.ceil(W / passo) + 2, ny = Math.ceil(H / passo) + 2, p: [number, number][] = []; for (let j = -1; j < ny; j++) for (let i = -1; i < nx; i++) p.push([(i + .5 + (R() - .5) * 1.05) * passo, (j + .5 + (R() - .5) * 1.05) * passo]);
  const vor = Delaunay.from(p).voronoi([-passo * 2, -passo * 2, W + passo * 2, H + passo * 2]), sc = sceglitore(m.marmi); c.fillStyle = m.fondo; c.fillRect(0, 0, W * s, H * s);
  for (let i = 0; i < p.length; i++) { const g = vor.cellPolygon(i); if (!g) continue; const cx = g.reduce((a, q) => a + q[0], 0) / g.length, cy = g.reduce((a, q) => a + q[1], 0) / g.length; c.fillStyle = varia(sc(R()), (R() - .5) * .16, (R() - .5) * 8); c.beginPath(); g.slice(0, -1).forEach(([x, y], h) => { const d = Math.hypot(x - cx, y - cy) || 1, f = Math.max(.3, (d - 15) / d), X = (cx + (x - cx) * f) * s, Y = (cy + (y - cy) * f) * s; h ? c.lineTo(X, Y) : c.moveTo(X, Y); }); c.closePath(); c.fill(); c.lineJoin = 'round'; c.lineWidth = 6 * s; c.strokeStyle = c.fillStyle; c.stroke(); }
  c.fillStyle = c.createPattern(rumore(), 'repeat')!; c.fillRect(0, 0, W * s, H * s);
}
