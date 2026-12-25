import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
// Disegna il tubo attraverso i prodotti e lo riempie con lo scorrimento.
export default function (el: HTMLElement) {
  const svg = el.querySelector('svg')!, P = [...svg.querySelectorAll('path')], N = [...el.querySelectorAll<HTMLElement>('[data-nodo]')], fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let L = 1, q = fermo ? 1 : 0, Y: number[] = []; const metti = () => P.forEach((p) => { p.style.strokeDasharray = `${L}`; p.style.strokeDashoffset = `${L * (1 - q)}`; });
  const traccia = () => {
    const r = el.getBoundingClientRect(), tel = r.width < 860; el.style.setProperty('--w', String(Math.round(Math.max(16, Math.min(38, r.width * .021)))));
    const n = N.map((x) => { const b = x.getBoundingClientRect(); return [b.left - r.left + b.width / 2, b.top - r.top + b.height / 2] as const; });
    let d = `M${r.width * .5} ${-60}C${r.width * .5} ${n[0][1] * .55} ${n[0][0]} ${n[0][1] * .4} ${n[0][0]} ${n[0][1]}`;
    for (let i = 1; i < n.length; i++) { const [a, b] = n[i - 1], [c, e] = n[i], m = (e - b) / 2; const x = r.width - 26, s = 150; d += tel ? `C${a} ${b + s * 1.2} ${x} ${b + s * .7} ${x} ${b + s * 1.7}L${x} ${e - s * 1.7}C${x} ${e - s * .7} ${c} ${e - s * 1.2} ${c} ${e}` : `C${a} ${b + m * 1.25} ${c} ${e - m * 1.25} ${c} ${e}`; }
    P.forEach((p) => p.setAttribute('d', d)); L = Math.ceil(P[0].getTotalLength()) + 2; let su = -1e9; Y = Array.from({ length: 241 }, (_, i) => (su = Math.max(su, P[0].getPointAtLength(L * i / 240).y))); metti();
  };
  traccia(); new ResizeObserver(traccia).observe(el);
  if (fermo) return;
  // La punta del tubo resta sempre a tre quarti dello schermo, qualunque sia la curva.
  const s = { y: -60 }, va = gsap.quickTo(s, 'y', { duration: .45, ease: 'power2.out', onUpdate: () => { let i = Y.findIndex((v) => v >= s.y); if (i < 0) i = 240; const a = Y[i - 1] ?? Y[0]; q = i ? (i - 1 + Math.min(1, (s.y - a) / Math.max(1, Y[i] - a))) / 240 : 0; metti(); } });
  ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onUpdate: (t) => va(t.scroll() - t.start - innerHeight * .25), onRefresh: (t) => va(t.scroll() - t.start - innerHeight * .25) });
  el.querySelectorAll('[data-pz]').forEach((p, i) => gsap.fromTo(p, { y: 70, rotate: i % 2 ? 7 : -7 }, { y: 0, rotate: 0, ease: 'power1.out', scrollTrigger: { trigger: p.parentElement, start: 'top bottom', end: 'center 55%', scrub: .6 } }));
}
