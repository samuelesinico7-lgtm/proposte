import gsap from 'gsap';
// Recinzione in scala vera: persona di 175 cm, maglie da 5 cm. Con il puntatore la rete cede e torna tesa.
const RETI: Record<string, { h: number[]; n: string }> = {
  romboidale: { n: 'Rete romboidale 50×50', h: [80, 100, 125, 150, 175, 200, 225, 250, 300] },
  rettangolare: { n: 'Rete elettrosaldata 50×100', h: [60, 80, 100, 125, 180, 200] },
  esagonale: { n: 'Rete esagonale', h: [40, 60, 80, 100] },
};
export default function (el: HTMLElement) {
  const c = el.querySelector('canvas')!, box = c.parentElement!, x = c.getContext('2d')!, r = el.querySelector<HTMLInputElement>('[type=range]')!, out = el.querySelector('output')!, vai = el.querySelector<HTMLAnchorElement>('[data-chiedi]')!;
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches, st = { h: fermo ? 200 : 20, a: 0 }, p = { x: -9, y: 0, f: 0 }; let tipo = 'romboidale', W = 0, H = 0, D = 1, inVista = true, chiesto = false;
  const disegna = () => {
    chiesto = false; if (!W || !inVista) return; const S = Math.min(Math.max(W / 9.2, 118), H / 3.05), T = H * .86, q = (cm: number) => (cm / 100) * S;
    x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H);
    // Colline, prato, albero e casa
    x.fillStyle = '#a9c8bd'; x.beginPath(); x.moveTo(0, T); for (let i = 0; i <= 40; i++) { const u = i / 40; x.lineTo(u * W, T - S * (.42 + .3 * Math.sin(u * 5 + 1) + .1 * Math.sin(u * 13))); } x.lineTo(W, T); x.fill();
    x.fillStyle = '#5d9a6b'; x.fillRect(0, T - S * .12, W, H);
    const ax = W * .78; x.fillStyle = '#2c5f47'; x.fillRect(ax - S * .05, T - S * 1.1, S * .1, S * 1.05); x.beginPath(); for (const [a, b, d] of [[0, 1.5, .5], [-.36, 1.26, .34], [.37, 1.3, .36], [.08, 1.8, .34]]) { x.moveTo(ax + a * S + d * S, T - b * S); x.arc(ax + a * S, T - b * S, d * S, 0, 7); } x.fill();
    // Persona di 175 cm e cane
    const px = W * (W < 700 ? .3 : .46); x.fillStyle = '#0d2b20'; x.strokeStyle = '#0d2b20'; x.lineCap = 'round'; x.beginPath(); x.arc(px, T - q(162), q(12.5), 0, 7); x.fill(); x.beginPath(); x.roundRect(px - q(20), T - q(146), q(40), q(66), q(13)); x.fill();
    x.lineWidth = q(15); x.beginPath(); x.moveTo(px - q(11), T - q(84)); x.lineTo(px - q(12), T - q(6)); x.moveTo(px + q(11), T - q(84)); x.lineTo(px + q(12), T - q(6)); x.stroke(); x.lineWidth = q(10); x.beginPath(); x.moveTo(px - q(17), T - q(138)); x.lineTo(px - q(30), T - q(82)); x.moveTo(px + q(17), T - q(138)); x.lineTo(px + q(36), T - q(100)); x.lineTo(px + q(47), T - q(86)); x.stroke();
    const cx = px + q(104); x.beginPath(); x.roundRect(cx - q(30), T - q(52), q(62), q(22), q(10)); x.fill(); x.lineWidth = q(7); x.beginPath(); for (const d of [-24, -15, 17, 26]) { x.moveTo(cx + q(d), T - q(36)); x.lineTo(cx + q(d), T - q(4)); } x.moveTo(cx + q(28), T - q(46)); x.lineTo(cx + q(48), T - q(68)); x.stroke(); x.beginPath(); x.ellipse(cx - q(36), T - q(60), q(15), q(9), -.2, 0, 7); x.fill();
    // Rete
    const h = q(st.h), G = T + S * .07, top = G - h, passo = S * 2.5, x0 = ((W / 2) % passo) - passo, R = S * .62;
    const M = (a: number, b: number): [number, number] => { if (!p.f) return [a, b]; const dx = a - p.x, dy = b - p.y, d = dx * dx + dy * dy, k = p.f * Math.exp(-d / (R * R)); let bordo = 1; const v = (((a - x0) % passo) + passo) % passo; bordo = Math.min(1, Math.min(v, passo - v) / (S * .3)); return [a - dx * k * .42 * bordo, b - dy * k * .42 * bordo * Math.min(1, (G - b) / (S * .2))]; };
    const linea = (a: number, b: number, a2: number, b2: number) => { const n = p.f ? Math.max(1, Math.ceil(Math.hypot(a2 - a, b2 - b) / 16)) : 1; for (let i = 0; i <= n; i++) { const [u, w] = M(a + ((a2 - a) * i) / n, b + ((b2 - b) * i) / n); i ? x.lineTo(u, w) : x.moveTo(u, w); } };
    x.save(); x.beginPath(); x.rect(0, top - 3 - (p.f ? S * .2 : 0), W, h + 6 + S * .3); x.clip(); x.strokeStyle = '#114f36'; x.lineWidth = Math.max(.85, S * .0068); x.lineCap = 'butt'; x.beginPath();
    if (tipo === 'romboidale') { const d = q(7.07); for (let i = -Math.ceil(h / d) - 1; i * d < W; i++) { const a = i * d; linea(a, top, a + h, G); linea(a + h, top, a, G); } }
    else if (tipo === 'rettangolare') { for (let a = 0; a < W; a += q(5)) linea(a, top, a, G); for (let b = G; b > top - 1; b -= q(10)) linea(0, b, W, b); }
    else { const s = q(5.1), l = s / 1.732; for (let r0 = 0; r0 * s < h + s; r0++) for (let a = -l; a < W; a += 3 * l) { const y = G - r0 * s; if (y < top) continue; linea(a, y, a + l, y); if (y - s / 2 > top) { linea(a + l, y, a + 1.5 * l, y - s / 2); linea(a + 1.5 * l, y - s / 2, a + 2.5 * l, y - s / 2); linea(a + 2.5 * l, y - s / 2, a + 3 * l, y); linea(a + 1.5 * l, y - s / 2, a + l, y - s); linea(a + 2.5 * l, y - s / 2, a + 3 * l, y - s); } } }
    x.stroke(); x.lineWidth *= 1.9; x.beginPath(); for (const b of [top + 1, G - h * .5, G - q(4)]) linea(0, b, W, b); x.stroke(); x.restore();
    x.fillStyle = '#0d3b28'; for (let a = x0; a < W + S; a += passo) { x.beginPath(); x.roundRect(a - q(2.6), top - q(9), q(5.2), h + q(14), q(1.5)); x.fill(); }
    x.fillStyle = '#467f55'; x.fillRect(0, G - 1, W, H - G + 2);
    // Quota
    const zx = W < 700 ? W - 26 : W * .93; x.strokeStyle = x.fillStyle = '#0d2b20'; x.lineWidth = 2; x.beginPath(); x.moveTo(zx, top); x.lineTo(zx, G); x.moveTo(zx - 9, top); x.lineTo(zx + 9, top); x.moveTo(zx - 9, G); x.lineTo(zx + 9, G); x.stroke();
  };
  const chiedi = () => { if (!chiesto) { chiesto = true; requestAnimationFrame(disegna); } };
  const testo = () => { const h = RETI[tipo].h[+r.value]; out.textContent = h + ' cm'; r.setAttribute('aria-valuetext', `${h} centimetri`); vai.href = `${el.dataset.vai}?rete=${encodeURIComponent(RETI[tipo].n)}&altezza=${h}`; return h; };
  const alza = (d = .9) => gsap.to(st, { h: testo(), duration: fermo ? 0 : d, ease: 'elastic.out(1, .75)', overwrite: true, onUpdate: chiedi, onComplete: chiedi });
  r.addEventListener('input', () => alza(.7));
  el.querySelectorAll<HTMLInputElement>('[type=radio]').forEach((b) => b.addEventListener('change', () => { const prima = RETI[tipo].h[+r.value]; tipo = b.value; const L = RETI[tipo].h; r.max = String(L.length - 1); r.value = String(L.reduce((m, v, i) => (Math.abs(v - prima) < Math.abs(L[m] - prima) ? i : m), 0)); alza(); }));
  if (!fermo) { box.addEventListener('pointermove', (e) => { const b = c.getBoundingClientRect(); p.x = e.clientX - b.left; p.y = e.clientY - b.top; gsap.to(p, { f: 1, duration: .35, overwrite: true, onUpdate: chiedi }); chiedi(); }); const via = () => gsap.to(p, { f: 0, duration: 1.1, ease: 'elastic.out(1.2, .3)', overwrite: true, onUpdate: chiedi }); box.addEventListener('pointerleave', via); box.addEventListener('pointercancel', via); }
  new ResizeObserver(() => { W = box.clientWidth; H = box.clientHeight; D = Math.min(devicePixelRatio || 1, 2); c.width = W * D; c.height = H * D; disegna(); }).observe(box);
  new IntersectionObserver(([e]) => { inVista = e.isIntersecting; if (inVista) chiedi(); }).observe(el);
  alza(1.6);
}
