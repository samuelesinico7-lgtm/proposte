// Le campane oscillano come pendoli: si muovono con lo scroll, suonano solo se qualcuno le tocca. L'orologio segna l'ora vera.
import gsap from 'gsap'; import { audio, rintocco } from '../suono';
export default function (el: HTMLElement) {
  const fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const B = [...el.querySelectorAll<HTMLElement>('.camp')].map((e, i) => ({ e, cp: e.querySelector<HTMLElement>('.cp')!, bt: e.querySelector<HTMLElement>('.bt')!, f: +e.dataset.f!, a: 0, v: 0, b: 0, vb: 0, k: i === 1 ? 7 : 13, suona: 0, spinta: 0, ult: 0 }));
  let vivo = false, t0 = 0, sy = scrollY;
  const passo = (t: number) => {
    if (!vivo) return; const dt = Math.min(.033, (t - t0) / 1000 || .016); t0 = t; let moto = 0;
    for (const c of B) {
      const pv = c.v; if (c.spinta > 0) { c.spinta -= dt; c.v += Math.sign(c.v || 1) * dt * (Math.abs(c.a) < .55 ? 3.4 : 0); }
      c.v += (-c.k * Math.sin(c.a) - .28 * c.v) * dt; c.a += c.v * dt; c.a = Math.max(-.72, Math.min(.72, c.a));
      // Il battaglio insegue la campana e colpisce il bordo quando lei inverte la corsa.
      c.vb += (-c.k * 1.7 * Math.sin(c.b) - 9 * (c.b - c.a * .55) * .6 - 1.1 * c.vb) * dt; c.b += c.vb * dt; const g = c.b - c.a; if (Math.abs(g) > .26) { c.b = c.a + Math.sign(g) * .26; c.vb = c.v * .6; }
      if (pv * c.v < 0 && Math.abs(c.a) > .13 && c.suona > 0 && t - c.ult > 240) { c.ult = t; c.suona--; rintocco(c.f, Math.min(1, .25 + Math.abs(c.a) * 1.5)); }
      c.cp.style.transform = `rotate(${c.a}rad)`; c.bt.style.transform = `rotate(${c.b}rad)`; moto += Math.abs(c.a) + Math.abs(c.v);
    }
    if (moto > .004) requestAnimationFrame(passo); else vivo = false;
  };
  const vai = () => { if (!vivo) { vivo = true; t0 = performance.now(); requestAnimationFrame(passo); } };
  const tira = (i: number, voce: boolean, n = 5) => { const c = B[i]; if (voce) { audio(); c.suona = n * 2; rintocco(c.f, .9); c.ult = performance.now(); } if (fermo) return; c.v += (c.v < 0 ? -1 : 1) * (voce ? 1.7 : .55); c.spinta = voce ? n * .8 : 0; vai(); };
  B.forEach((c, i) => c.e.addEventListener('click', () => tira(i, true)));
  el.querySelector('[data-suona]')!.addEventListener('click', () => { const r = B[1].e.getBoundingClientRect(); if (r.bottom > innerHeight - 40) scrollTo({ top: scrollY + r.top - innerHeight * .4, behavior: fermo ? 'auto' : 'smooth' }); audio(); [1, 2, 0].forEach((i, k) => setTimeout(() => tira(i, true, 7), 350 + k * 620)); });
  if (!fermo) { [1, 0, 2].forEach((i, k) => setTimeout(() => tira(i, false), 900 + k * 260)); new IntersectionObserver((e) => { if (e[0].isIntersecting) addEventListener('scroll', scorre, { passive: true }); else removeEventListener('scroll', scorre); }).observe(el.querySelector('.cima')!); }
  function scorre() { const d = scrollY - sy; sy = scrollY; const s = Math.max(-40, Math.min(40, d)); B.forEach((c, i) => { if (Math.abs(c.a) < .3) c.v += s * .0032 * (i === 1 ? 1 : i ? -1.2 : 1.2); }); vai(); }
  const h = el.querySelector<SVGGElement>('[data-lan=h]')!, m = el.querySelector<SVGGElement>('[data-lan=m]')!, ora = el.querySelector<HTMLElement>('[data-ora]')!; const o = { m: 0 };
  const segna = () => { h.setAttribute('transform', `rotate(${o.m / 2})`); m.setAttribute('transform', `rotate(${o.m * 6})`); }, adesso = () => { const d = new Date(); ora.textContent = d.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }); return d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60; };
  o.m = fermo ? adesso() : 0; adesso(); segna(); let giunto = fermo;
  if (!fermo) new IntersectionObserver((e, x) => { if (e[0].isIntersecting) { x.disconnect(); const q = adesso(); o.m = q - 200; gsap.to(o, { m: q, duration: 2.6, ease: 'power3.inOut', onUpdate: segna, onComplete: () => { giunto = true; } }); } }, { threshold: .5 }).observe(h.ownerSVGElement!);
  setInterval(() => { const q = adesso(); if (giunto) { o.m = q; segna(); } }, 1000);
}
