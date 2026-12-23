// Compone il pavimento di una stanza su una tela: campo, bordo, decoro.
import { campo, incerta, latoGrana, rumore, tela, varia, type C2 } from './motore';
import { bordo, cotto, forme, tinte } from './disegni';
import { colore, esterni, miscele } from './materiali';
export interface Scelta { stanza: string; miscela: string; grana: string; bordo: string; cb: string; decoro: string; cd: string; ce: string; nome: string; lucido: number; seme: number; mia?: [string, number][]; fondo?: string }
export const base: Scelta = { stanza: 'ingresso', miscela: 'bruno', grana: 'grossa', bordo: 'sagomata', cb: 'nero', decoro: 'rosa', cd: 'nero', ce: 'bianco', nome: 'Rocca', lucido: 90, seme: 1 };
export const stanze: Record<string, { nome: string; est: [number, number, number, number]; vis: [number, number, number, number]; centro: [number, number]; r: number; fuori?: boolean }> = {
  ingresso: { nome: 'Ingresso', est: [-2700, -3400, 2700, 3600], vis: [-2700, -3400, 2700, 2300], centro: [0, -900], r: 800 },
  soggiorno: { nome: 'Soggiorno', est: [-3200, -3200, 3200, 3600], vis: [-3200, -3200, 3200, 2100], centro: [-350, -500], r: 760 },
  portico: { nome: 'Portico', est: [-4200, -3400, 4200, 4400], vis: [-4200, -3400, 4200, 3100], centro: [-900, -500], r: 800, fuori: true },
};
export const eFuori = (s: Scelta) => !!stanze[s.stanza].fuori;
export const mistura = (s: Scelta) => s.miscela === 'mia' && s.mia?.length ? { fondo: s.fondo || '#d8d2c4', marmi: s.mia } : miscele.find((m) => m.id === s.miscela) ?? miscele[0];
export function stendi(c: C2, s: Scelta, W: number, H: number, k: number) { // campo su W x H mm
  if (eFuori(s)) { const e = esterni.find((x) => x.id === s.miscela) ?? esterni[0]; if (e.stile === 'incerta') { incerta(c, W, H, k, e, 5 + s.seme); return; } ripeti(c, campo(e, e.stile, k, s.seme), latoGrana(e.stile), W, H, k); return; }
  ripeti(c, campo(mistura(s), s.grana, k, s.seme), latoGrana(s.grana), W, H, k);
}
function ripeti(c: C2, t: HTMLCanvasElement, L: number, W: number, H: number, k: number) { const p = c.createPattern(t, 'repeat')!; p.setTransform(new DOMMatrix().scale((L * k) / t.width)); c.fillStyle = p; c.fillRect(0, 0, W * k, H * k); }
export function pavimento(s: Scelta, lato: number, tutto: boolean | [number, number, number, number] = false): HTMLCanvasElement {
  const z = stanze[s.stanza], [x0, y0, x1, y1] = Array.isArray(tutto) ? tutto : tutto ? z.est : z.vis, W = x1 - x0, H = y1 - y0, k = lato / Math.max(W, H), t = tela(W * k, H * k), c = t.getContext('2d', { alpha: false })!;
  stendi(c, s, W, H, k); c.save(); c.scale(k, k); c.translate(-x0, -y0); const ti = intarsi(c, k);
  if (z.fuori) {
    if (s.bordo === 'corsie') for (const x of [-1750, -150]) { for (let y = y0; y < y1; y += 800) { c.fillStyle = '#6b665d'; c.fillRect(x - 6, y - 6, 332, 812); c.fillStyle = varia('#d9d1c3', Math.sin(y * 3.1 + x) * .05, 3); c.fillRect(x, y, 320, 794); } c.fillStyle = c.createPattern(rumore(), 'repeat')!; c.fillRect(x, y0, 320, H); }
    if (s.bordo === 'cotto') cotto(c, () => { c.beginPath(); c.rect(z.est[0], z.est[1], z.est[2] - z.est[0], z.est[3] - z.est[1]); c.rect(z.est[2] - 260, z.est[1] + 260, -(z.est[2] - z.est[0]) + 520, z.est[3] - z.est[1] - 520); });
  } else if (s.bordo !== 'nessuno') bordo(c, s.bordo, z.est, ti, { a: colore(s.cb), b: colore(s.cb === 'bianco' ? 'nero' : 'bianco'), c: colore('oro') });
  if (s.decoro !== 'nessuno') { c.translate(...z.centro); decoro(c, s, z.r, ti); }
  c.restore(); return t;
}
// Le tessere si generano alla risoluzione della tela, poi si riportano in millimetri.
export const intarsi = (c: C2, k: number) => { const t = tinte(c, k), giaFatti = new Set<string>(); return (col: string) => { const p = t(col); if (!giaFatti.has(col)) { p.setTransform(new DOMMatrix().scale(1 / k)); giaFatti.add(col); } return p; }; };
export function decoro(c: C2, s: Scelta, r: number, ti: (c: string) => CanvasPattern) { const f = forme[s.decoro]; if (f) f(c, s.decoro === 'gigli' ? r * .92 : r, ti, { a: colore(s.cd), b: colore(s.ce), c: colore(s.cd === 'rosso' || s.ce === 'rosso' ? 'oro' : 'rosso') }, s.nome.trim() || 'Mozzo'); }
