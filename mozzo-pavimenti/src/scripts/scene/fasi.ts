// Dal massetto al lucido: un quadrato di pavimento che cambia mentre si legge. Poche operazioni per fotogramma, niente blocco dello scorrimento.
import gsap from 'gsap';
import { campo, caso, disegna, latoGrana, pezzi, rumore, sceglitore, tela } from '../../pavimento/motore';
import { miscele } from '../../pavimento/materiali';
export default function (el: HTMLElement) {
  const cv = el.querySelector('canvas')!, c = cv.getContext('2d', { alpha: false })!, voci = [...el.querySelectorAll<HTMLElement>('[data-fase]')], m = miscele.find((x) => x.id === 'corallo')!, sc = sceglitore(m.marmi), MM = 520; let S = 0, massetto: HTMLCanvasElement, grezzo: HTMLCanvasElement, levig: HTMLCanvasElement, lucido: HTMLCanvasElement, rete: HTMLCanvasElement; const o = { p: 0 };
  const q = pezzi('grossa', 2).filter((z) => z.x < MM + 30 && z.y < MM + 30), R = caso(4), ord = q.map(() => R());
  function prepara() {
    const k = S / MM; massetto = tela(S); let x = massetto.getContext('2d', { alpha: false })!; x.fillStyle = '#a89f92'; x.fillRect(0, 0, S, S); for (let i = 0; i < 1500; i++) { x.fillStyle = `rgb(${R() > .5 ? '80 74 66' : '205 198 186'} / ${.1 + R() * .3})`; const r = (1 + R() * 4) * k; x.beginPath(); x.arc(R() * S, R() * S, r * .6, 0, 7); x.fill(); } x.fillStyle = x.createPattern(rumore(), 'repeat')!; x.fillRect(0, 0, S, S);
    rete = tela(S); x = rete.getContext('2d')!; const g = 104 * k; for (const [ox, col, l] of [[2.4 * k, 'rgb(30 25 20 / .4)', 5], [0, '#6f6a66', 4.4], [-.9 * k, '#b9b4ae', 1.3]] as [number, string, number][]) { x.strokeStyle = col; x.lineWidth = l * k; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(0, i * g + ox + g * .1); x.lineTo(S, i * g + ox + g * .1); x.moveTo(i * g + ox + g * .1, 0); x.lineTo(i * g + ox + g * .1, S); x.stroke(); } }
    const t = campo(m, 'grossa', k, 2), stampa = (f: (x: CanvasRenderingContext2D) => void) => { const a = tela(S), y = a.getContext('2d', { alpha: false })!, p = y.createPattern(t, 'repeat')!; p.setTransform(new DOMMatrix().scale((latoGrana('grossa') * k) / t.width)); y.fillStyle = p; y.fillRect(0, 0, S, S); f(y); return a; }, velo = (y: CanvasRenderingContext2D, col: string) => { y.fillStyle = col; y.fillRect(0, 0, S, S); };
    grezzo = stampa((y) => { velo(y, 'rgb(164 152 138 / .72)'); y.fillStyle = y.createPattern(rumore(), 'repeat')!; y.fillRect(0, 0, S, S); }); levig = stampa((y) => velo(y, 'rgb(205 196 185 / .36)')); lucido = stampa(() => {});
  }
  const st = (a: number, b: number) => { const t = Math.max(0, Math.min(1, (o.p - a) / (b - a))); return t * t * (3 - 2 * t); };
  function dis() {
    if (!S) return; const k = S / MM; c.globalAlpha = 1; c.drawImage(massetto, 0, 0); const a = st(.03, .13); if (a > 0 && o.p < .37) { c.save(); c.beginPath(); c.rect(0, 0, S * a, S); c.clip(); c.drawImage(rete, 0, 0); c.restore(); }
    const getto = st(.12, .22), sem = Math.max(0, Math.min(1, (o.p - .17) / .19)); if (getto > 0 && o.p < .37) { c.globalAlpha = getto * .96; c.fillStyle = m.fondo; c.fillRect(0, 0, S, S); c.globalAlpha = 1; for (let i = 0; i < q.length; i++) { const t = (sem * 1.25 - ord[i]) / .25; if (t <= 0) continue; const z = q[i], f = t < 1 ? 1 + (1 - t) * 1.6 : 1, y = z.y - (t < 1 ? (1 - t) * 60 : 0); if (t < 1) { c.globalAlpha = .25; c.fillStyle = '#2a1a12'; c.beginPath(); c.arc((z.x + 10 * (1 - t)) * k, (z.y + 14 * (1 - t)) * k, z.r * k, 0, 7); c.fill(); c.globalAlpha = 1; } disegna(c, z, z.x, y, k, sc(z.k), 'grossa', f); } }
    const g = st(.33, .4); if (g > 0) { c.globalAlpha = g; c.drawImage(grezzo, 0, 0); c.globalAlpha = 1; }
    const spazza = (im: HTMLCanvasElement, t: number, col: string) => { if (t <= 0) return; const r = S * 1.5 * t; c.save(); c.beginPath(); c.arc(S * .5, S * .5, r, 0, 7); c.clip(); c.drawImage(im, 0, 0); c.restore(); if (t < 1) { c.strokeStyle = col; c.lineWidth = 9 * k; c.beginPath(); c.arc(S * .5, S * .5, r, 0, 7); c.stroke(); } };
    spazza(levig, st(.44, .62), 'rgb(90 80 70 / .55)'); spazza(lucido, st(.72, .86), 'rgb(255 236 205 / .6)');
    const l = st(.8, .98); if (l > 0) { const X = S * (-.35 + (o.p - .8) * 3.4); c.save(); c.globalAlpha = .34 * l; c.fillStyle = '#fff'; c.transform(1, 0, -.42, 1, 0, 0); for (const i of [0, 1]) for (const j of [0, 1]) { c.fillRect(X + S * (.25 + i * .3), S * (.12 + j * .4), S * .26, S * .36); } c.restore(); c.globalAlpha = 1; }
    let v = 0; [.4, .69].forEach((s, i) => { if (o.p > s) v = i + 1; }); voci.forEach((x, i) => x.classList.toggle('qui', i === v));
  }
  const misura = () => { const r = cv.getBoundingClientRect(), s = Math.round(r.width * Math.min(devicePixelRatio || 1, 2)); if (s && Math.abs(s - S) > 4) { S = cv.width = cv.height = s; prepara(); dis(); } };
  const inizio = new IntersectionObserver(([e]) => { if (e.isIntersecting) { inizio.disconnect(); misura(); new ResizeObserver(misura).observe(cv); } }, { rootMargin: '70%' }); inizio.observe(el);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { o.p = 1; voci.forEach((x) => x.classList.add('qui')); return; }
  gsap.to(o, { p: 1, ease: 'none', onUpdate: dis, scrollTrigger: { trigger: el.querySelector('.passi'), start: 'top 65%', end: 'bottom 75%', scrub: .5 } });
}
