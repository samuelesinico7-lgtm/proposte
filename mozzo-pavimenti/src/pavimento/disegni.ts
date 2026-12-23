// Bordi e decori intarsiati, ispirati ai lavori fotografati. Ogni forma è riempita di tessere.
import { type C2, mosaico, varia } from './motore';
export type Tinta = (col: string) => CanvasPattern;
export const tinte = (c: C2, s: number): Tinta => { const m = new Map<string, CanvasPattern>(); return (col) => { let p = m.get(col); if (!p) { const t = mosaico(col, s, 3 + m.size); p = c.createPattern(t, 'repeat')!; m.set(col, p); } return p; }; };
type P = [number, number];
const poli = (c: C2, p: P[]) => { c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); };
const giri = (n: number, f: (i: number) => void, c: C2) => { for (let i = 0; i < n; i++) { c.save(); c.rotate((i * 2 * Math.PI) / n); f(i); c.restore(); } };
export interface Tavolozza { a: string; b: string; c: string }
type Forma = (c: C2, r: number, t: Tinta, k: Tavolozza, testo?: string) => void;

export const forme: Record<string, Forma> = {
  // rosa dei venti a otto punte, ogni punta metà chiara e metà scura
  rosa(c, r, t, k) {
    const punta = (R: number, w: number) => { for (const [s, col] of [[1, k.a], [-1, k.b]] as [number, string][]) { poli(c, [[0, 0], [s * w, -w], [0, -R]]); c.fillStyle = t(col); c.fill(); } };
    c.save(); c.rotate(Math.PI / 4); giri(4, () => punta(r * .68, r * .17), c); c.restore(); giri(4, () => punta(r, r * .19), c);
    c.lineWidth = r * .02; c.strokeStyle = t(k.a); c.beginPath(); c.arc(0, 0, r * 1.12, 0, 6.3); c.lineWidth = r * .045; c.stroke();
  },
  // stella lunga a otto punte con raggi chiari dietro
  stella(c, r, t, k) {
    c.save(); c.rotate(Math.PI / 8); giri(8, () => { poli(c, [[0, 0], [r * .12, -r * .34], [0, -r * .72], [-r * .12, -r * .34]]); c.fillStyle = t(k.b); c.fill(); }, c); c.restore();
    giri(8, () => { poli(c, [[0, 0], [r * .1, -r * .25], [0, -r]]); c.fillStyle = t(k.a); c.fill(); poli(c, [[0, 0], [-r * .1, -r * .25], [0, -r]]); c.fillStyle = t(k.c); c.fill(); }, c);
    c.beginPath(); c.arc(0, 0, r * .07, 0, 6.3); c.fillStyle = t(k.b); c.fill();
  },
  // fiore a petali che girano, contornati di tessere scure
  fiore(c, r, t, k) {
    giri(8, () => { c.beginPath(); c.moveTo(0, -r * .14); c.bezierCurveTo(-r * .5, -r * .38, -r * .38, -r * .86, r * .05, -r); c.bezierCurveTo(r * .26, -r * .8, r * .34, -r * .42, 0, -r * .14); c.closePath(); c.fillStyle = t(k.b); c.fill(); c.lineWidth = r * .062; c.lineJoin = 'round'; c.strokeStyle = t(k.a); c.stroke(); }, c);
    c.beginPath(); c.arc(0, 0, r * .13, 0, 6.3); c.fillStyle = t(k.c); c.fill(); c.lineWidth = r * .05; c.stroke();
  },
  // quattro gigli simmetrici
  gigli(c, r, t, k) {
    const petalo = (a: number, l: number, w: number, ric: number) => { c.save(); c.rotate(a); c.beginPath(); c.moveTo(-w * .16, -r * .1); c.bezierCurveTo(-w * 1.05, -l * .45, -w * .9 + ric, -l * .92, ric, -l); c.bezierCurveTo(w * .7 + ric, -l * .92, w * .8, -l * .45, w * .16, -r * .1); c.closePath(); c.fillStyle = t(k.b); c.fill(); c.lineWidth = r * .022; c.strokeStyle = t(k.a); c.stroke(); c.restore(); };
    for (const s of [1, -1]) { c.save(); c.scale(s, 1); for (const v of [1, -1]) { c.save(); c.scale(1, v); petalo(.32, r * .66, r * .19, -r * .05); petalo(.98, r * .86, r * .17, r * .04); petalo(1.42, r * 1.06, r * .13, -r * .05); c.restore(); } c.restore(); }
    for (const [x, y, q] of [[0, 0, .1], [0, -.34, .055], [0, .34, .055], [.42, 0, .055], [-.42, 0, .055]]) { c.beginPath(); c.arc(x * r, y * r, q * r, 0, 6.3); c.fillStyle = t(k.a); c.fill(); }
  },
  // medaglione ovale con il nome
  nome(c, r, t, k, testo = 'Mozzo') {
    c.save(); c.font = `${r}px "Yesteryear", cursive`; const w = Math.max(r * .5, c.measureText(testo).width), f = Math.min(1.05, (r * 2.05) / w); c.restore();
    const rx = r * 1.35, ry = r * .72; c.lineWidth = r * .15; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 6.3); c.strokeStyle = t(k.b); c.stroke();
    c.lineWidth = r * .032; c.strokeStyle = t(k.a); for (const d of [.09, -.09]) { c.beginPath(); c.ellipse(0, 0, rx + r * d, ry + r * d, 0, 0, 6.3); c.stroke(); }
    c.save(); c.scale(f, f); c.font = `${r}px "Yesteryear", cursive`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = t(k.a); c.strokeStyle = t(k.a); c.lineWidth = r * .022; c.lineJoin = 'round'; c.fillText(testo, 0, r * .28); c.strokeText(testo, 0, r * .28); c.restore();
  },
  stella8(c, r, t, k) { giri(8, () => { poli(c, [[0, -r * .1], [r * .17, -r * .44], [0, -r], [-r * .17, -r * .44]]); c.lineWidth = r * .055; c.lineJoin = 'round'; c.strokeStyle = t(k.a); c.stroke(); }, c); c.beginPath(); c.arc(0, 0, r * .07, 0, 6.3); c.fillStyle = t(k.a); c.fill(); },
  rombo(c, r) { cotto(c, () => poli(c, [[0, -r * .62], [r, 0], [0, r * .62], [-r, 0]])); },
};
export function cotto(c: C2, forma: () => void) { // mattoncini in cotto
  c.save(); forma(); c.clip(); c.fillStyle = '#c9b7a2'; c.fillRect(-9000, -9000, 18000, 18000); const h = 62; for (let j = -70; j < 90; j++) for (let i = -22; i < 32; i++) { const v = Math.sin(i * 12.9 + j * 78.2) * 43758.5; c.fillStyle = varia('#a4553a', ((v - Math.floor(v)) - .5) * .36, 0); c.fillRect(i * 250 + (j % 2 ? 125 : 0), j * h, 240, h - 9); } c.restore();
}
// Contorno del bordo: rettangolo di stanza rientrato di d, con angoli sagomati se serve.
function giro(c: C2, x0: number, y0: number, x1: number, y1: number, d: number, sag = 0) {
  x0 += d; y0 += d; x1 -= d; y1 -= d; c.beginPath(); if (!sag) { c.rect(x0, y0, x1 - x0, y1 - y0); return; }
  // angoli rientranti: un gradino, un quarto di cerchio, un altro gradino
  const g = sag, q = g * .2, R = g * .8, th = Math.asin(q / R), pi = Math.PI, angoli: [number, number, number][] = [[x1, y0, 0], [x1, y1, 1], [x0, y1, 2], [x0, y0, 3]];
  angoli.forEach(([X, Y, n], i) => {
    const co = Math.cos((n * pi) / 2), si = Math.sin((n * pi) / 2), pt = (u: number, v: number): P => [X + u * co - v * si, Y + u * si + v * co], w = R * Math.cos(th);
    const p0 = pt(-g, 0); i ? c.lineTo(...p0) : c.moveTo(...p0); c.lineTo(...pt(-g, q)); c.lineTo(...pt(-w, q)); c.arc(X, Y, R, pi - th + (n * pi) / 2, pi / 2 + th + (n * pi) / 2, true); c.lineTo(...pt(-q, g)); c.lineTo(...pt(0, g));
  }); c.closePath();
}
export function bordo(c: C2, tipo: string, r: [number, number, number, number], t: Tinta, k: Tavolozza) {
  const g = (d: number, l: number, col: string, sag = 0) => { giro(c, ...r, d, sag); c.lineWidth = l; c.lineJoin = 'miter'; c.strokeStyle = t(col); c.stroke(); };
  if (tipo === 'filetto') g(330, 52, k.a);
  if (tipo === 'fascia') { g(300, 170, k.a); g(440, 26, k.b); g(182, 26, k.b); }
  if (tipo === 'sagomata') { g(290, 150, k.a, 760); g(412, 34, k.b, 700); g(180, 30, k.b, 800); }
  if (tipo === 'greca') {
    g(210, 24, k.a); g(500, 24, k.a); const u = 210, [x0, y0, x1, y1] = [r[0] + 355, r[1] + 355, r[2] - 355, r[3] - 355]; c.strokeStyle = t(k.a); c.lineWidth = 34; c.lineJoin = 'miter'; c.lineCap = 'butt';
    const lato = (ax: number, ay: number, bx: number, by: number) => { const L = Math.hypot(bx - ax, by - ay), n = Math.round((L - 260) / u), p = (L - 260) / n; c.save(); c.translate(ax, ay); c.rotate(Math.atan2(by - ay, bx - ax)); c.translate(130, 0); c.beginPath(); const h = 78; c.moveTo(0, h); for (let i = 0; i < n; i++) { const X = i * p; c.lineTo(X, -h); c.lineTo(X + p * .74, -h); c.lineTo(X + p * .74, h * .42); c.lineTo(X + p * .36, h * .42); c.lineTo(X + p * .36, -h * .22); c.moveTo(X, h); c.lineTo(X + p, h); } c.stroke(); c.restore(); };
    lato(x0, y0, x1, y0); lato(x1, y0, x1, y1); lato(x1, y1, x0, y1); lato(x0, y1, x0, y0); c.fillStyle = t(k.b); for (const [x, y] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) c.fillRect(x - 70, y - 70, 140, 140);
  }
  if (tipo === 'volute') {
    const [x0, y0, x1, y1] = [r[0] + 260, r[1] + 260, r[2] - 260, r[3] - 260], q = 560; c.lineCap = 'round'; c.strokeStyle = t(k.a); c.fillStyle = t(k.a);
    for (const [ax, ay, bx, by] of [[x0 + q, y0, x1 - q, y0], [x1, y0 + q, x1, y1 - q], [x1 - q, y1, x0 + q, y1], [x0, y1 - q, x0, y0 + q]]) { c.lineWidth = 62; c.beginPath(); c.moveTo(ax, ay); c.lineTo(bx, by); c.stroke(); }
    for (const [X, Y, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x1, y1, -1, -1], [x0, y1, 1, -1]]) for (const m of [0, 1]) {
      c.save(); c.translate(X, Y); c.scale(sx, sy); if (m) c.transform(0, 1, 1, 0, 0, 0);
      c.lineWidth = 58; c.beginPath(); c.moveTo(q, 0); c.bezierCurveTo(q - 40, 210, q - 250, 260, q - 300, 130); c.bezierCurveTo(q - 330, 30, q - 210, 0, q - 200, 80); c.stroke(); c.lineWidth = 46; c.beginPath(); c.moveTo(q - 250, 215); c.bezierCurveTo(230, 250, 130, 190, 60, 60); c.stroke(); c.restore();
    }
    for (const [X, Y, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x1, y1, -1, -1], [x0, y1, 1, -1]]) { c.save(); c.translate(X, Y); c.scale(sx, sy); c.beginPath(); c.moveTo(330, 330); c.quadraticCurveTo(150, 260, 40, 20); c.quadraticCurveTo(20, 20, 20, 40); c.quadraticCurveTo(260, 150, 330, 330); c.fill(); c.restore(); }
  }
}
