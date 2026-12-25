// Lettore essenziale di DXF testuali: linee, archi, cerchi e polilinee. Il resto viene contato e segnalato.
type P = [number, number]; interface Forma { p: P[]; c?: boolean }
const arco = (x: number, y: number, r: number, a: number, b: number): P[] => { if (b < a) b += 2 * Math.PI; const n = Math.max(8, Math.ceil((b - a) / .1)); return Array.from({ length: n + 1 }, (_, i) => [x + r * Math.cos(a + ((b - a) * i) / n), y + r * Math.sin(a + ((b - a) * i) / n)]); };
/** Tratto curvo di polilinea: il "bulge" è la tangente di un quarto dell'angolo. */
const curva = (a: P, b: P, k: number): P[] => { if (!k) return [b]; const t = 4 * Math.atan(k), dx = b[0] - a[0], dy = b[1] - a[1], c = Math.hypot(dx, dy); if (!c) return [b]; const m = (1 - k * k) / (4 * k), x = (a[0] + b[0]) / 2 - dy * m, y = (a[1] + b[1]) / 2 + dx * m, r = Math.hypot(a[0] - x, a[1] - y), s = Math.atan2(a[1] - y, a[0] - x), n = Math.max(4, Math.ceil(Math.abs(t) / .1)); return Array.from({ length: n }, (_, i) => [x + r * Math.cos(s + (t * (i + 1)) / n), y + r * Math.sin(s + (t * (i + 1)) / n)]); };
export function leggi(t: string) {
  const R = t.split(/\r\n|\r|\n/), C: [number, string][] = []; for (let i = 0; i + 1 < R.length; i += 2) C.push([parseInt(R[i]), R[i + 1].trim()]);
  let i = C.findIndex(([c, v], k) => c === 2 && v === 'ENTITIES' && C[k - 1]?.[1] === 'SECTION'); if (i < 0) return null;
  const iu = C.findIndex(([c, v]) => c === 9 && v === '$INSUNITS'), un = iu >= 0 ? Number(C[iu + 1][1]) : 4, k = ({ 1: 25.4, 5: 10, 6: 1000 } as Record<number, number>)[un] ?? 1, F: Forma[] = []; let altri = 0, poli: { v: [number, number, number][]; ch: boolean } | null = null;
  const chiudi = (v: [number, number, number][], ch: boolean) => { if (v.length < 2) return; const p: P[] = [[v[0][0], v[0][1]]]; for (let j = 1; j < v.length + (ch ? 1 : 0); j++) { const a = v[j - 1], b = v[j % v.length]; p.push(...curva([a[0], a[1]], [b[0], b[1]], a[2])); } F.push({ p }); };
  for (i++; i < C.length && C[i][1] !== 'ENDSEC';) {
    if (C[i][0] !== 0) { i++; continue; } const tipo = C[i][1], G: [number, number | string][] = []; for (i++; i < C.length && C[i][0] !== 0; i++) G.push([C[i][0], C[i][1]]); const n = (c: number) => Number(G.find((g) => g[0] === c)?.[1] ?? 0), gr = Math.PI / 180;
    if (tipo === 'LINE') F.push({ p: [[n(10), n(20)], [n(11), n(21)]] });
    else if (tipo === 'CIRCLE') F.push({ p: arco(n(10), n(20), n(40), 0, 2 * Math.PI), c: true });
    else if (tipo === 'ARC') F.push({ p: arco(n(10), n(20), n(40), n(50) * gr, n(51) * gr) });
    else if (tipo === 'LWPOLYLINE') { const v: [number, number, number][] = []; for (const [c, x] of G) { if (c === 10) v.push([Number(x), 0, 0]); else if (c === 20 && v.length) v[v.length - 1][1] = Number(x); else if (c === 42 && v.length) v[v.length - 1][2] = Number(x); } chiudi(v, (n(70) & 1) === 1); }
    else if (tipo === 'POLYLINE') poli = { v: [], ch: (n(70) & 1) === 1 }; else if (tipo === 'VERTEX' && poli) poli.v.push([n(10), n(20), n(42)]); else if (tipo === 'SEQEND') { if (poli) chiudi(poli.v, poli.ch); poli = null; }
    else altri++;
  }
  if (!F.length) return null; let x0 = 1e12, y0 = 1e12, x1 = -1e12, y1 = -1e12, l = 0;
  F.forEach((f) => f.p.forEach((p, j) => { p[0] *= k; p[1] *= k; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); if (j) l += Math.hypot(p[0] - f.p[j - 1][0], p[1] - f.p[j - 1][1]); }));
  return { F, x0, y0, w: x1 - x0, h: y1 - y0, l, fori: F.filter((f) => f.c).length, altri };
}
const esempio = () => { const e: (string | number)[] = [0, 'SECTION', 2, 'ENTITIES', 0, 'LWPOLYLINE', 90, 8, 70, 1]; ([[40, 0, 0], [860, 0, .41421], [900, 40, 0], [900, 380, .41421], [860, 420, 0], [560, 420, -1], [340, 420, 0], [40, 420, .41421], [0, 380, 0], [0, 40, .41421]] as number[][]).forEach(([x, y, b]) => e.push(10, x, 20, y, 42, b)); [[60, 60], [840, 60], [60, 360], [840, 360]].forEach(([x, y]) => e.push(0, 'CIRCLE', 10, x, 20, y, 40, 14)); for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) e.push(0, 'CIRCLE', 10, 175 + i * 50, 20, 90 + j * 50, 40, 11); e.push(0, 'ENDSEC', 0, 'EOF'); return e.join('\n'); };
export default function (el: HTMLElement) {
  const q = <T extends Element = HTMLElement>(s: string) => el.querySelector<T>(s)!, num = (v: number) => Math.round(v).toLocaleString('it-IT');
  const mostra = (t: string, nome: string) => {
    let r: ReturnType<typeof leggi> = null; try { r = leggi(t); } catch { r = null; }
    if (!r || !(r.w > 0 || r.h > 0)) { q('[data-nota]').textContent = `Non riesco a leggere ${nome}. Serve un DXF in formato testo, con linee, archi o polilinee. Potete comunque inviarlo con il modulo.`; q('[data-dis]').removeAttribute('d'); ['ing', 'fori', 'lung', 'sta'].forEach((k) => { q(`[data-${k}]`).textContent = '-'; }); const v = document.querySelector<HTMLInputElement>('[name="misure"]'); if (v) v.value = ''; return; }
    const s = Math.min(1000 / Math.max(r.w, 1), 500 / Math.max(r.h, 1)) * .94, ox = 500 - (r.w * s) / 2, oy = 250 + (r.h * s) / 2, d = q<SVGPathElement>('[data-dis]'); d.setAttribute('d', r.F.map((f) => 'M' + f.p.map(([x, y]) => `${(ox + (x - r!.x0) * s).toFixed(1)} ${(oy - (y - r!.y0) * s).toFixed(1)}`).join('L')).join(''));
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { const n = 1200; d.animate([{ strokeDasharray: `0 ${n}` }, { strokeDasharray: `${n} 0` }], { duration: 1500, easing: 'ease-out' }); }
    const a = Math.min(r.w, r.h), b = Math.max(r.w, r.h), sta = a <= 1500 && b <= 3000; q('[data-ing]').textContent = `${num(r.w)} x ${num(r.h)} mm`; q('[data-fori]').textContent = String(r.fori); q('[data-lung]').textContent = `${(r.l / 1000).toLocaleString('it-IT', { maximumFractionDigits: 1 })} m`; q('[data-sta]').textContent = sta ? 'Ci sta' : 'Troppo grande';
    q('[data-nota]').textContent = `${nome}: letto.${r.altri ? ` Testi, quote e curve particolari (${r.altri}) non sono disegnati qui.` : ''} Le misure sono state riportate nel modulo.`;
    const m = document.querySelector<HTMLInputElement>('[name="misure"]'); if (m) { m.value = `${num(r.w)} x ${num(r.h)} mm, ${r.fori === 1 ? '1 foro' : `${r.fori} fori`}`; m.dispatchEvent(new Event('input', { bubbles: true })); }
  };
  q<HTMLInputElement>('[data-file]').addEventListener('change', async (e) => { const f = (e.target as HTMLInputElement).files?.[0]; if (f) mostra(await f.text(), f.name); }); q('[data-prova]').addEventListener('click', () => mostra(esempio(), 'Disegno di esempio'));
}
